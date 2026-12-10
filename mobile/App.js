import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  ActivityIndicator,
  Alert,
  StatusBar,
  Platform,
  RefreshControl,
  NativeModules
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import axios from 'axios';

// Automatically detect host IP from Expo Metro bundler or use tunnel API URL when running over a tunnel
const FALLBACK_API_URL = 'https://trace-ctrl-mysql-strikes.trycloudflare.com/api';

const isTunnelHost = (host) =>
  /\.(trycloudflare\.com|exp\.direct|ngrok\.io|ngrok-free\.app|loca\.lt)$/i.test(host || '');

const getApiBaseUrl = () => {
  if (process.env.EXPO_PUBLIC_API_URL) {
    return process.env.EXPO_PUBLIC_API_URL;
  }
  try {
    const scriptURL = NativeModules?.SourceCode?.scriptURL;
    if (scriptURL) {
      const address = scriptURL.split('://')[1]?.split('/')[0];
      const host = address?.split(':')[0];
      if (isTunnelHost(host)) {
        return FALLBACK_API_URL;
      }
      if (host && host !== 'localhost' && host !== '127.0.0.1') {
        return `http://${host}:8000/api`;
      }
    }
  } catch (e) {}
  return 'http://10.50.251.137:8000/api';
};

const API_URL = getApiBaseUrl();

const api = axios.create({
  baseURL: API_URL,
  timeout: 45000,
});

// Attach JWT token automatically and ensure baseURL uses current host
api.interceptors.request.use(async (config) => {
  try {
    const dynamicBase = getApiBaseUrl();
    if (dynamicBase) {
      config.baseURL = dynamicBase;
    }
    const token = await AsyncStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (e) {}
  return config;
});

const LOADING_STEPS = [
  'Uploading your food photograph...',
  'AI identifying ingredients on your plate...',
  'Estimating serving sizes and calories...',
  'Calibrating micronutrient densities...',
  'Formulating personalized dietary insights...',
];

const resolveImageUploadMeta = (asset) => {
  const uri = asset.uri;
  let mimeType = (asset.mimeType || '').toLowerCase();
  let filename = asset.fileName || uri.split('/').pop() || 'meal.jpg';

  // Ensure supported mimeType and file extension for backend validate_image
  if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(mimeType)) {
    if (/\.png$/i.test(filename)) mimeType = 'image/png';
    else if (/\.webp$/i.test(filename)) mimeType = 'image/webp';
    else mimeType = 'image/jpeg';
  }

  if (!/\.(jpg|jpeg|png|webp)$/i.test(filename)) {
    const ext = mimeType === 'image/png' ? 'png' : mimeType === 'image/webp' ? 'webp' : 'jpg';
    filename = `${filename.replace(/[^a-zA-Z0-9_-]/g, '') || 'meal'}.${ext}`;
  }

  return { uri, filename, mimeType };
};

export default function App() {
  const [user, setUser] = useState(null);
  const [initialLoading, setInitialLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard, analyze, history, profile
  const [refreshing, setRefreshing] = useState(false);

  // Auth states
  const [authMode, setAuthMode] = useState('signin'); // signin, signup, reset
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState(null);
  const [authSuccess, setAuthSuccess] = useState(null);

  // Dashboard states
  const [todayData, setTodayData] = useState(null);
  const [summaryData, setSummaryData] = useState(null);
  const [waterData, setWaterData] = useState(null);
  const [customWater, setCustomWater] = useState('');
  const [waterLoading, setWaterLoading] = useState(false);
  const [showWaterLogs, setShowWaterLogs] = useState(false);
  const [dashboardLoading, setDashboardLoading] = useState(false);

  // Analyze states
  const [selectedImage, setSelectedImage] = useState(null);
  const [mealDescription, setMealDescription] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [analyzeError, setAnalyzeError] = useState(null);
  const [selectedMealReport, setSelectedMealReport] = useState(null);
  const [deletingMealId, setDeletingMealId] = useState(null);

  // History states
  const [mealsHistory, setMealsHistory] = useState([]);
  const [historySearch, setHistorySearch] = useState('');
  const [historyLoading, setHistoryLoading] = useState(false);

  // Profile goals state
  const [profileName, setProfileName] = useState('');
  const [calorieGoal, setCalorieGoal] = useState('2000');
  const [proteinGoal, setProteinGoal] = useState('150');
  const [carbsGoal, setCarbsGoal] = useState('225');
  const [fatGoal, setFatGoal] = useState('65');
  const [fiberGoal, setFiberGoal] = useState('30');
  const [savingProfile, setSavingProfile] = useState(false);

  const syncProfileForm = (u) => {
    if (!u) return;
    setProfileName(u.name || '');
    setCalorieGoal(String(u.calorie_goal ?? 2000));
    setProteinGoal(String(u.protein_goal ?? 150));
    setCarbsGoal(String(u.carbs_goal ?? 225));
    setFatGoal(String(u.fat_goal ?? 65));
    setFiberGoal(String(u.fiber_goal ?? 30));
  };

  // Cycle loading messages during meal analysis
  useEffect(() => {
    let interval;
    if (analyzing) {
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev < LOADING_STEPS.length - 1 ? prev + 1 : prev));
      }, 2500);
    } else {
      setLoadingStep(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [analyzing]);

  // 1. Initial Auth Check on App startup
  useEffect(() => {
    const initAuth = async () => {
      try {
        const storedToken = await AsyncStorage.getItem('token');
        if (storedToken) {
          try {
            const res = await api.get('/auth/me');
            setUser(res.data);
            syncProfileForm(res.data);
          } catch (err) {
            await AsyncStorage.removeItem('token');
            setUser(null);
          }
        }
      } catch (err) {
        console.log('Session check error', err);
      } finally {
        setInitialLoading(false);
      }
    };
    initAuth();
  }, []);

  // 2. Fetch dashboard data when user logs in
  const fetchDashboardData = async () => {
    if (!user) return;
    setDashboardLoading(true);
    try {
      const [todayRes, summaryRes, waterRes] = await Promise.all([
        api.get('/dashboard/today').catch(() => null),
        api.get('/dashboard/summary').catch(() => null),
        api.get('/water/today').catch(() => null),
      ]);
      if (todayRes?.data) setTodayData(todayRes.data);
      if (summaryRes?.data) setSummaryData(summaryRes.data);
      if (waterRes?.data) setWaterData(waterRes.data);
    } catch (err) {
      console.log('Dashboard fetch error', err);
    } finally {
      setDashboardLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  // 3. Auth Handlers
  const handleAuthSubmit = async () => {
    setAuthError(null);
    setAuthSuccess(null);
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setAuthError('Please enter your email address.');
      return;
    }

    if (authMode === 'reset') {
      if (!resetToken.trim() || resetToken.trim().length < 10) {
        setAuthError('Please enter a valid password reset verification token.');
        return;
      }
      if (!password || password.length < 8) {
        setAuthError('New password must be at least 8 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setAuthError('Passwords do not match.');
        return;
      }
      setAuthSubmitting(true);
      try {
        const res = await api.post('/auth/reset-password', {
          email: cleanEmail,
          reset_token: resetToken.trim(),
          new_password: password,
        });
        setAuthSuccess(res.data?.message || res.data?.detail || 'Password reset successfully! You can now sign in.');
        setAuthMode('signin');
        setPassword('');
        setConfirmPassword('');
        setResetToken('');
      } catch (err) {
        const detail = err.response?.data?.detail;
        setAuthError(typeof detail === 'string' ? detail : 'Failed to reset password. Please check your verification token.');
      } finally {
        setAuthSubmitting(false);
      }
      return;
    }

    if (!password) {
      setAuthError('Please enter your password.');
      return;
    }

    if (authMode === 'signup') {
      if (!name.trim()) {
        setAuthError('Please enter your full name.');
        return;
      }
      if (password.length < 6) {
        setAuthError('Password must be at least 6 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setAuthError('Passwords do not match.');
        return;
      }
    }

    setAuthSubmitting(true);
    try {
      if (authMode === 'signup') {
        await api.post('/auth/register', {
          name: name.trim(),
          email: cleanEmail,
          password,
        });
      }

      const loginRes = await api.post('/auth/login', {
        email: cleanEmail,
        password,
      });

      const token = loginRes.data.access_token;
      await AsyncStorage.setItem('token', token);

      const meRes = await api.get('/auth/me');
      setUser(meRes.data);
      syncProfileForm(meRes.data);
      setActiveTab('dashboard');
    } catch (err) {
      const detail = err.response?.data?.detail;
      let msg = 'Authentication failed. Please verify credentials.';
      if (typeof detail === 'string') {
        msg = detail;
      } else if (err.message) {
        msg = err.message;
      }
      setAuthError(msg);
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem('token');
    setUser(null);
    setTodayData(null);
    setSummaryData(null);
    setWaterData(null);
    setSelectedMealReport(null);
    setMealsHistory([]);
    setAuthMode('signin');
  };

  // 4. Water Logging Handlers
  const handleLogWater = async (amount) => {
    const ml = parseInt(amount, 10);
    if (isNaN(ml) || ml <= 0 || ml > 5000) {
      Alert.alert('Invalid Amount', 'Please enter a water amount between 1 and 5000 ml.');
      return;
    }
    setWaterLoading(true);
    try {
      await api.post('/water', { amount_ml: ml });
      const res = await api.get('/water/today');
      setWaterData(res.data);
      setCustomWater('');
    } catch (err) {
      Alert.alert('Error', 'Failed to log water.');
    } finally {
      setWaterLoading(false);
    }
  };

  const handleDeleteWaterLog = async (logId) => {
    try {
      await api.delete(`/water/${logId}`);
      const res = await api.get('/water/today');
      setWaterData(res.data);
    } catch (err) {
      Alert.alert('Error', 'Failed to delete water entry.');
    }
  };

  // 5. Image Picker Handlers (compressed quality 0.5 for fast reliable uploads)
  const handleTakePhoto = async () => {
    setAnalyzeError(null);
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Camera Permission', 'Please enable camera access to take food photos.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.5,
    });
    if (!result.canceled && result.assets && result.assets.length > 0) {
      setSelectedImage(result.assets[0]);
    }
  };

  const handlePickFromGallery = async () => {
    setAnalyzeError(null);
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Gallery Permission', 'Please enable gallery access to choose food photos.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.5,
    });
    if (!result.canceled && result.assets && result.assets.length > 0) {
      setSelectedImage(result.assets[0]);
    }
  };

  // 6. Meal Analysis Handler using native fetch() for reliable React Native multipart uploads
  const handleAnalyzeMeal = async () => {
    setAnalyzeError(null);
    if (!selectedImage && !mealDescription.trim()) {
      setAnalyzeError('Please capture/select a photo or enter a meal description.');
      return;
    }

    setAnalyzing(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 90000);

    try {
      const formData = new FormData();
      if (mealDescription.trim()) {
        formData.append('description', mealDescription.trim());
      }
      if (selectedImage) {
        const { uri, filename, mimeType } = resolveImageUploadMeta(selectedImage);
        formData.append('image', {
          uri: Platform.OS === 'android' ? uri : uri.replace('file://', ''),
          name: filename,
          type: mimeType,
        });
      }

      const token = await AsyncStorage.getItem('token');
      const targetUrl = `${getApiBaseUrl()}/analyze`;
      const headers = {};
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const response = await fetch(targetUrl, {
        method: 'POST',
        headers,
        body: formData,
        signal: controller.signal,
      });

      const responseText = await response.text();
      let data = null;
      try {
        data = responseText ? JSON.parse(responseText) : null;
      } catch (parseErr) {
        data = null;
      }

      if (!response.ok) {
        const detail = data?.detail || `Server error (${response.status})`;
        throw new Error(typeof detail === 'string' ? detail : 'AI food analysis failed.');
      }

      setSelectedMealReport(data);
      setSelectedImage(null);
      setMealDescription('');
      fetchDashboardData();
      if (activeTab === 'history') {
        fetchHistory(historySearch);
      }
    } catch (err) {
      const msg =
        err.name === 'AbortError'
          ? 'Analysis timed out. Please try a shorter description or smaller photo.'
          : err.message || 'AI food analysis could not be completed.';
      setAnalyzeError(msg);
      Alert.alert('Analysis Failed', msg);
    } finally {
      clearTimeout(timeoutId);
      setAnalyzing(false);
    }
  };

  // 7. Open or Delete Meal Report
  const handleOpenMealReport = async (meal) => {
    setSelectedMealReport(meal);
    try {
      const res = await api.get(`/meals/${meal.id}`);
      if (res?.data) setSelectedMealReport(res.data);
    } catch (err) {
      // Keep local meal object if offline fetch fails
    }
  };

  const handleDeleteMeal = (mealId) => {
    Alert.alert(
      'Delete Meal',
      'Are you sure you want to delete this meal record?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            setDeletingMealId(mealId);
            try {
              await api.delete(`/meals/${mealId}`);
              setSelectedMealReport(null);
              setMealsHistory((prev) => prev.filter((m) => m.id !== mealId));
              fetchDashboardData();
            } catch (err) {
              Alert.alert('Error', 'Failed to delete meal record.');
            } finally {
              setDeletingMealId(null);
            }
          },
        },
      ]
    );
  };

  // 8. Fetch History (supports server-side search like HistoryPage.tsx)
  const fetchHistory = async (searchText = historySearch) => {
    setHistoryLoading(true);
    try {
      const res = await api.get(`/meals?search=${encodeURIComponent(searchText || '')}`);
      setMealsHistory(res.data || []);
    } catch (err) {
      console.log('History fetch error', err);
    } finally {
      setHistoryLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'history' && user) {
      const timer = setTimeout(() => {
        fetchHistory(historySearch);
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [activeTab, historySearch, user]);

  // 9. Profile Goals Save
  const handleSaveProfile = async () => {
    const cVal = parseInt(calorieGoal, 10);
    const pVal = parseFloat(proteinGoal);
    const cbVal = parseFloat(carbsGoal);
    const fVal = parseFloat(fatGoal);
    const fbVal = parseFloat(fiberGoal);

    if (!profileName.trim()) {
      Alert.alert('Validation Error', 'Name cannot be blank.');
      return;
    }
    if (isNaN(cVal) || cVal < 500 || cVal > 10000) {
      Alert.alert('Validation Error', 'Daily calorie target must be between 500 and 10,000 kcal.');
      return;
    }

    setSavingProfile(true);
    try {
      const res = await api.put('/profile', {
        name: profileName.trim(),
        calorie_goal: cVal,
        protein_goal: isNaN(pVal) ? 150 : pVal,
        carbs_goal: isNaN(cbVal) ? 225 : cbVal,
        fat_goal: isNaN(fVal) ? 65 : fVal,
        fiber_goal: isNaN(fbVal) ? 30 : fbVal,
      });
      setUser(res.data);
      syncProfileForm(res.data);
      Alert.alert('Success', 'Profile goals updated successfully!');
      fetchDashboardData();
    } catch (err) {
      const detail = err.response?.data?.detail;
      Alert.alert('Error', typeof detail === 'string' ? detail : 'Failed to update profile targets.');
    } finally {
      setSavingProfile(false);
    }
  };

  const renderContent = () => {
    // -------------------------------------------------------------
    // LOADING SPLASH SCREEN
    // -------------------------------------------------------------
    if (initialLoading) {
      return (
        <SafeAreaView style={styles.centerContainer}>
          <StatusBar barStyle="dark-content" />
          <ActivityIndicator size="large" color="#10b981" />
          <Text style={styles.loadingText}>Starting NutriGuide...</Text>
        </SafeAreaView>
      );
    }

    // -------------------------------------------------------------
    // AUTHENTICATION SCREEN (Sign In / Sign Up / Reset)
    // -------------------------------------------------------------
    if (!user) {
      return (
        <SafeAreaView style={styles.authContainer}>
          <StatusBar barStyle="dark-content" />
          <ScrollView contentContainerStyle={styles.authScroll} keyboardShouldPersistTaps="handled">
            <View style={styles.authHeader}>
              <View style={styles.logoBadge}>
                <Text style={styles.logoEmoji}>🥗</Text>
              </View>
              <Text style={styles.appTitle}>
                {authMode === 'signin'
                  ? 'Welcome Back'
                  : authMode === 'signup'
                  ? 'Join NutriGuide'
                  : 'Reset Password'}
              </Text>
              <Text style={styles.appSubtitle}>
                {authMode === 'signin'
                  ? 'Sign in to access your AI nutrition & food dashboard.'
                  : authMode === 'signup'
                  ? 'Track your meals and balance daily nutrition with Gemini AI.'
                  : 'Enter your registered email and set a new password.'}
              </Text>
            </View>

            {authError && (
              <View style={styles.errorBanner}>
                <Text style={styles.errorText}>⚠️ {authError}</Text>
                {authMode === 'signin' && authError.toLowerCase().includes('password') && (
                  <TouchableOpacity
                    onPress={() => {
                      setAuthMode('reset');
                      setAuthError(null);
                    }}
                    style={styles.inlineActionBtn}
                  >
                    <Text style={styles.inlineActionText}>Forgot password? Reset Password →</Text>
                  </TouchableOpacity>
                )}
                {authMode === 'signup' && authError.toLowerCase().includes('already exists') && (
                  <TouchableOpacity
                    onPress={() => {
                      setAuthMode('signin');
                      setAuthError(null);
                    }}
                    style={styles.inlineActionBtn}
                  >
                    <Text style={styles.inlineActionText}>Switch to Sign In →</Text>
                  </TouchableOpacity>
                )}
              </View>
            )}

            {authSuccess && (
              <View style={styles.successBanner}>
                <Text style={styles.successText}>✅ {authSuccess}</Text>
              </View>
            )}

            <View style={styles.formCard}>
              {authMode === 'signup' && (
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Full Name</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="e.g. Alex Morgan"
                    value={name}
                    onChangeText={setName}
                    autoCapitalize="words"
                  />
                </View>
              )}

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Email Address</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="name@example.com"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.inputGroup}>
                <View style={styles.labelRow}>
                  <Text style={styles.inputLabel}>
                    {authMode === 'reset' ? 'New Password' : 'Password'}
                  </Text>
                  {authMode === 'signin' && (
                    <TouchableOpacity
                      onPress={() => {
                        setAuthMode('reset');
                        setAuthError(null);
                      }}
                    >
                      <Text style={styles.forgotLink}>Forgot Password?</Text>
                    </TouchableOpacity>
                  )}
                </View>
                <View style={styles.passwordRow}>
                  <TextInput
                    style={[styles.textInput, { flex: 1 }]}
                    placeholder="••••••••"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                  />
                  <TouchableOpacity
                    style={styles.eyeBtn}
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Text style={styles.eyeText}>{showPassword ? 'Hide' : 'Show'}</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {authMode === 'reset' && (
                <View style={styles.inputGroup}>
                  <View style={styles.labelRow}>
                    <Text style={styles.inputLabel}>Verification Token</Text>
                    <TouchableOpacity
                      onPress={async () => {
                        setAuthError(null);
                        setAuthSuccess(null);
                        const cleanEmail = email.trim().toLowerCase();
                        if (!cleanEmail) {
                          setAuthError('Please enter your email address first.');
                          return;
                        }
                        try {
                          const r = await api.post('/auth/forgot-password', { email: cleanEmail });
                          setAuthSuccess(r.data?.message || 'Verification token requested.');
                        } catch (e) {
                          setAuthError('Unable to request reset verification token.');
                        }
                      }}
                    >
                      <Text style={styles.forgotLink}>Request Token</Text>
                    </TouchableOpacity>
                  </View>
                  <TextInput
                    style={styles.textInput}
                    placeholder="Paste signed reset token"
                    value={resetToken}
                    onChangeText={setResetToken}
                    autoCapitalize="none"
                  />
                </View>
              )}

              {(authMode === 'signup' || authMode === 'reset') && (
                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>
                    {authMode === 'reset' ? 'Confirm New Password' : 'Confirm Password'}
                  </Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry={!showPassword}
                  />
                </View>
              )}

              <TouchableOpacity
                style={styles.primaryBtn}
                onPress={handleAuthSubmit}
                disabled={authSubmitting}
              >
                {authSubmitting ? (
                  <ActivityIndicator color="#ffffff" />
                ) : (
                  <Text style={styles.primaryBtnText}>
                    {authMode === 'signin'
                      ? 'Sign In'
                      : authMode === 'signup'
                      ? 'Create Account'
                      : 'Update Password'}
                  </Text>
                )}
              </TouchableOpacity>
            </View>

            <View style={styles.authFooter}>
              {authMode === 'reset' ? (
                <TouchableOpacity
                  onPress={() => {
                    setAuthMode('signin');
                    setAuthError(null);
                  }}
                >
                  <Text style={styles.footerLink}>← Back to Sign In</Text>
                </TouchableOpacity>
              ) : authMode === 'signup' ? (
                <View style={styles.footerRow}>
                  <Text style={styles.footerText}>Already have an account? </Text>
                  <TouchableOpacity
                    onPress={() => {
                      setAuthMode('signin');
                      setAuthError(null);
                    }}
                  >
                    <Text style={styles.footerLink}>Sign In</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <View style={styles.footerRow}>
                  <Text style={styles.footerText}>Don't have an account? </Text>
                  <TouchableOpacity
                    onPress={() => {
                      setAuthMode('signup');
                      setAuthError(null);
                    }}
                  >
                    <Text style={styles.footerLink}>Sign Up</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </ScrollView>
        </SafeAreaView>
      );
    }

    // -------------------------------------------------------------
    // FULL MEAL REPORT VIEW (Matches MealReportPage.tsx)
    // -------------------------------------------------------------
    if (selectedMealReport) {
      const meal = selectedMealReport;
      const nutrition = meal.nutrition || {};
      const micro = meal.micronutrients || {};
      const foods = meal.foods || [];
      const insight = meal.insight || {};
      const score = insight.health_score || 0;
      const mealNameLower = (meal.meal_name || '').toLowerCase();
      const isNonFood =
        score === 0 ||
        (nutrition.calories === 0 &&
          nutrition.protein === 0 &&
          nutrition.carbohydrates === 0 &&
          nutrition.fat === 0) ||
        mealNameLower.includes('non-food') ||
        mealNameLower.includes('unrecognized') ||
        mealNameLower.includes('not a food');

      const baseHost = getApiBaseUrl().replace('/api', '');
      const imageUri = meal.image_url
        ? meal.image_url.startsWith('http')
          ? meal.image_url
          : `${baseHost}${meal.image_url}`
        : null;

      return (
        <SafeAreaView style={styles.appContainer}>
          <StatusBar barStyle="dark-content" />
          <View style={styles.reportTopBar}>
            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => setSelectedMealReport(null)}
            >
              <Text style={styles.backBtnText}>← Back</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.deleteOutlineBtn}
              onPress={() => handleDeleteMeal(meal.id)}
              disabled={deletingMealId === meal.id}
            >
              <Text style={styles.deleteOutlineText}>
                {deletingMealId === meal.id ? 'Deleting...' : '🗑️ Delete'}
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent}>
            <View style={styles.reportCard}>
              <Text style={styles.reportSuper}>Nutrition Report</Text>
              <Text style={styles.reportTitle}>{meal.meal_name}</Text>
              {meal.description ? (
                <Text style={styles.reportDesc}>{meal.description}</Text>
              ) : null}

              {imageUri && (
                <Image
                  source={{ uri: imageUri }}
                  style={styles.reportImage}
                  resizeMode="cover"
                />
              )}

              {/* Score Badge */}
              <View
                style={[
                  styles.scoreBadge,
                  {
                    backgroundColor: isNonFood
                      ? '#f1f5f9'
                      : score >= 80
                      ? '#ecfdf5'
                      : score >= 50
                      ? '#fffbeb'
                      : '#fef2f2',
                  },
                ]}
              >
                <Text
                  style={[
                    styles.scoreNumber,
                    {
                      color: isNonFood
                        ? '#64748b'
                        : score >= 80
                        ? '#10b981'
                        : score >= 50
                        ? '#f59e0b'
                        : '#ef4444',
                    },
                  ]}
                >
                  {isNonFood ? 'Non-Food Item' : `${score} / 100`}
                </Text>
                <Text style={styles.scoreSub}>
                  {isNonFood ? 'No nutritional calories assigned' : 'Nutritional Health Score'}
                </Text>
              </View>

              {/* Macronutrients Grid */}
              <Text style={styles.sectionHeader}>Macronutrients</Text>
              <View style={styles.macroGrid}>
                <View style={styles.macroBox}>
                  <Text style={styles.macroVal}>{nutrition.calories || 0}</Text>
                  <Text style={styles.macroLbl}>Calories</Text>
                </View>
                <View style={[styles.macroBox, { borderLeftColor: '#ef4444', borderLeftWidth: 3 }]}>
                  <Text style={styles.macroVal}>{nutrition.protein || 0}g</Text>
                  <Text style={styles.macroLbl}>Protein</Text>
                </View>
                <View style={[styles.macroBox, { borderLeftColor: '#f59e0b', borderLeftWidth: 3 }]}>
                  <Text style={styles.macroVal}>{nutrition.carbohydrates || 0}g</Text>
                  <Text style={styles.macroLbl}>Carbs</Text>
                </View>
                <View style={[styles.macroBox, { borderLeftColor: '#3b82f6', borderLeftWidth: 3 }]}>
                  <Text style={styles.macroVal}>{nutrition.fat || 0}g</Text>
                  <Text style={styles.macroLbl}>Fat</Text>
                </View>
              </View>

              {/* Fiber, Sugar, Sodium */}
              <View style={styles.macroGrid}>
                <View style={[styles.macroBox, { borderLeftColor: '#10b981', borderLeftWidth: 3 }]}>
                  <Text style={styles.macroVal}>{nutrition.fiber || 0}g</Text>
                  <Text style={styles.macroLbl}>Fiber</Text>
                </View>
                <View style={styles.macroBox}>
                  <Text style={styles.macroVal}>{nutrition.sugar || 0}g</Text>
                  <Text style={styles.macroLbl}>Sugar</Text>
                </View>
                <View style={styles.macroBox}>
                  <Text style={styles.macroVal}>{nutrition.sodium || 0}mg</Text>
                  <Text style={styles.macroLbl}>Sodium</Text>
                </View>
              </View>

              {/* Detected Food Items */}
              {foods.length > 0 && (
                <View style={{ marginBottom: 16 }}>
                  <Text style={styles.sectionHeader}>Detected Food Items ({foods.length})</Text>
                  {foods.map((food, idx) => (
                    <View key={food.id || idx} style={styles.foodRow}>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.foodName}>{food.name}</Text>
                        <Text style={styles.foodQty}>
                          {food.estimated_quantity} • P: {food.protein}g • C: {food.carbohydrates}g • F: {food.fat}g
                        </Text>
                      </View>
                      <Text style={styles.foodCal}>{food.calories} kcal</Text>
                    </View>
                  ))}
                </View>
              )}

              {/* Micronutrients */}
              {Object.keys(micro).length > 0 && (
                <View style={{ marginBottom: 16 }}>
                  <Text style={styles.sectionHeader}>Micronutrients</Text>
                  <View style={styles.microGrid}>
                    <View style={styles.microBox}>
                      <Text style={styles.microVal}>{micro.iron || 0}mg</Text>
                      <Text style={styles.microLbl}>Iron</Text>
                    </View>
                    <View style={styles.microBox}>
                      <Text style={styles.microVal}>{micro.calcium || 0}mg</Text>
                      <Text style={styles.microLbl}>Calcium</Text>
                    </View>
                    <View style={styles.microBox}>
                      <Text style={styles.microVal}>{micro.magnesium || 0}mg</Text>
                      <Text style={styles.microLbl}>Magnesium</Text>
                    </View>
                    <View style={styles.microBox}>
                      <Text style={styles.microVal}>{micro.potassium || 0}mg</Text>
                      <Text style={styles.microLbl}>Potassium</Text>
                    </View>
                    <View style={styles.microBox}>
                      <Text style={styles.microVal}>{micro.vitamin_a || 0}µg</Text>
                      <Text style={styles.microLbl}>Vit A</Text>
                    </View>
                    <View style={styles.microBox}>
                      <Text style={styles.microVal}>{micro.vitamin_c || 0}mg</Text>
                      <Text style={styles.microLbl}>Vit C</Text>
                    </View>
                    <View style={styles.microBox}>
                      <Text style={styles.microVal}>{micro.vitamin_d || 0}µg</Text>
                      <Text style={styles.microLbl}>Vit D</Text>
                    </View>
                    <View style={styles.microBox}>
                      <Text style={styles.microVal}>{micro.vitamin_b12 || 0}µg</Text>
                      <Text style={styles.microLbl}>Vit B12</Text>
                    </View>
                  </View>
                </View>
              )}

              {/* AI Insights & Summary */}
              {insight.summary && (
                <View style={styles.insightBox}>
                  <Text style={styles.insightTitle}>💡 AI Nutritionist Summary</Text>
                  <Text style={styles.insightText}>{insight.summary}</Text>
                </View>
              )}

              {insight.recommendations && insight.recommendations.length > 0 && (
                <View style={styles.recsBox}>
                  <Text style={styles.recsTitle}>Recommendations</Text>
                  {insight.recommendations.map((rec, i) => (
                    <Text key={i} style={styles.recItem}>• {rec}</Text>
                  ))}
                </View>
              )}

              <TouchableOpacity
                style={styles.primaryBtn}
                onPress={() => {
                  setSelectedMealReport(null);
                  setActiveTab('dashboard');
                }}
              >
                <Text style={styles.primaryBtnText}>✓ Done & View Dashboard</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </SafeAreaView>
      );
    }

    // -------------------------------------------------------------
    // COMPUTED DASHBOARD HELPERS
    // -------------------------------------------------------------
    const todayStats = todayData?.today || {};
    const calCurrent = todayStats.calories || 0;
    const calGoal = todayStats.calorie_goal || user?.calorie_goal || 2000;
    const calPct = Math.min(100, Math.round((calCurrent / calGoal) * 100));

    const weeklyChart = summaryData?.weekly_chart || [];
    const maxWeeklyCal = Math.max(
      calGoal,
      ...weeklyChart.map((d) => d.calories || 0),
      1
    );

    const waterTotal = waterData?.total_ml || 0;
    const waterGoal = waterData?.goal_ml || 2000;
    const waterPct = Math.min(100, Math.round((waterTotal / waterGoal) * 100));

    // -------------------------------------------------------------
    // MAIN APP SCREEN (Dashboard / Analyze / History / Profile)
    // -------------------------------------------------------------
    return (
      <SafeAreaView style={styles.appContainer}>
        <StatusBar barStyle="dark-content" />

        {/* Top Header */}
        <View style={styles.appHeader}>
          <View>
            <Text style={styles.welcomeSuper}>NutriGuide AI • Welcome back,</Text>
            <Text style={styles.welcomeName}>{user.name || 'Eater'} 👋</Text>
          </View>
          <TouchableOpacity style={styles.avatarBtn} onPress={() => setActiveTab('profile')}>
            <Text style={styles.avatarText}>{(user.name || 'U').charAt(0).toUpperCase()}</Text>
          </TouchableOpacity>
        </View>

        {/* Main Tab Content */}
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => {
                setRefreshing(true);
                fetchDashboardData();
                if (activeTab === 'history') fetchHistory(historySearch);
              }}
            />
          }
        >
          {/* ----------------- DASHBOARD TAB ----------------- */}
          {activeTab === 'dashboard' && (
            <View style={styles.tabContent}>
              {/* Calories + Summary Stats */}
              <View style={styles.card}>
                <View style={styles.rowBetween}>
                  <Text style={styles.cardSuper}>TODAY'S CALORIES</Text>
                  <Text style={styles.badgeText}>{calPct}% of goal</Text>
                </View>
                <View style={styles.calorieRow}>
                  <Text style={styles.calorieCurrent}>{calCurrent}</Text>
                  <Text style={styles.calorieGoal}>/ {calGoal} kcal</Text>
                </View>
                <View style={styles.progressBarBg}>
                  <View style={[styles.progressBarFill, { width: `${calPct}%` }]} />
                </View>

                {/* Quick Summary Pills (Matches DashboardPage.tsx) */}
                <View style={styles.kpiRow}>
                  <View style={styles.kpiBox}>
                    <Text style={styles.kpiValue}>
                      {todayData?.average_health_score ? `${todayData.average_health_score}` : '--'}
                    </Text>
                    <Text style={styles.kpiLabel}>Avg Health Score</Text>
                  </View>
                  <View style={styles.kpiBox}>
                    <Text style={styles.kpiValue}>{todayData?.meals_count ?? 0}</Text>
                    <Text style={styles.kpiLabel}>Meals Today</Text>
                  </View>
                  <View style={styles.kpiBox}>
                    <Text style={styles.kpiValue}>{Math.max(0, calGoal - calCurrent)}</Text>
                    <Text style={styles.kpiLabel}>kcal Remaining</Text>
                  </View>
                </View>
              </View>

              {/* Macros Row with Progress */}
              <View style={styles.card}>
                <Text style={styles.cardSuper}>TARGET MACRONUTRIENTS</Text>
                <View style={styles.macroPillRow}>
                  {[
                    {
                      label: 'Protein',
                      val: todayStats.protein || 0,
                      goal: todayStats.protein_goal || 150,
                      color: '#ef4444',
                    },
                    {
                      label: 'Carbs',
                      val: todayStats.carbohydrates || 0,
                      goal: todayStats.carbs_goal || 225,
                      color: '#f59e0b',
                    },
                    {
                      label: 'Fat',
                      val: todayStats.fat || 0,
                      goal: todayStats.fat_goal || 65,
                      color: '#3b82f6',
                    },
                    {
                      label: 'Fiber',
                      val: todayStats.fiber || 0,
                      goal: todayStats.fiber_goal || 30,
                      color: '#10b981',
                    },
                  ].map((m) => {
                    const pct = Math.min(100, Math.round((m.val / (m.goal || 1)) * 100));
                    return (
                      <View key={m.label} style={styles.macroPill}>
                        <Text style={[styles.macroPillName, { color: m.color }]}>{m.label}</Text>
                        <Text style={styles.macroPillVal}>{m.val}g</Text>
                        <Text style={styles.macroPillTarget}>of {m.goal}g</Text>
                        <View style={styles.miniBarBg}>
                          <View
                            style={[
                              styles.miniBarFill,
                              { width: `${pct}%`, backgroundColor: m.color },
                            ]}
                          />
                        </View>
                      </View>
                    );
                  })}
                </View>
              </View>

              {/* Weekly Calories Trend Chart */}
              {weeklyChart.length > 0 && (
                <View style={styles.card}>
                  <View style={styles.rowBetween}>
                    <Text style={styles.cardSuper}>WEEKLY CALORIES TREND</Text>
                    <Text style={styles.chartSubText}>
                      {summaryData?.total_meals || 0} meals (7d)
                    </Text>
                  </View>
                  <View style={styles.chartRow}>
                    {weeklyChart.map((item, idx) => {
                      const heightPct = Math.max(
                        6,
                        Math.round(((item.calories || 0) / maxWeeklyCal) * 100)
                      );
                      const isToday = idx === weeklyChart.length - 1;
                      return (
                        <View key={item.day} style={styles.chartCol}>
                          <Text style={styles.chartVal}>
                            {item.calories > 0 ? item.calories : ''}
                          </Text>
                          <View style={styles.chartBarTrack}>
                            <View
                              style={[
                                styles.chartBarFill,
                                {
                                  height: `${heightPct}%`,
                                  backgroundColor: isToday ? '#10b981' : '#94a3b8',
                                },
                              ]}
                            />
                          </View>
                          <Text style={[styles.chartDay, isToday && { color: '#10b981' }]}>
                            {item.day}
                          </Text>
                        </View>
                      );
                    })}
                  </View>
                </View>
              )}

              {/* Water Tracker Card (with Custom Input + Logs) */}
              <View style={styles.card}>
                <View style={styles.waterHeader}>
                  <Text style={styles.cardSuper}>💧 HYDRATION TRACKER</Text>
                  <Text style={styles.waterCount}>
                    {waterTotal} / {waterGoal} ml
                  </Text>
                </View>
                <View style={[styles.progressBarBg, { marginBottom: 12 }]}>
                  <View
                    style={[
                      styles.progressBarFill,
                      { width: `${waterPct}%`, backgroundColor: '#0284c7' },
                    ]}
                  />
                </View>
                <View style={styles.waterBtnRow}>
                  {[250, 500, 750].map((amt) => (
                    <TouchableOpacity
                      key={amt}
                      style={styles.waterBtn}
                      onPress={() => handleLogWater(amt)}
                      disabled={waterLoading}
                    >
                      <Text style={styles.waterBtnText}>+{amt} ml</Text>
                    </TouchableOpacity>
                  ))}
                </View>

                <View style={styles.customWaterRow}>
                  <TextInput
                    style={styles.customWaterInput}
                    placeholder="Custom ml (e.g. 350)"
                    value={customWater}
                    onChangeText={setCustomWater}
                    keyboardType="numeric"
                  />
                  <TouchableOpacity
                    style={styles.customWaterBtn}
                    onPress={() => handleLogWater(customWater)}
                    disabled={waterLoading || !customWater.trim()}
                  >
                    <Text style={styles.customWaterBtnText}>Add</Text>
                  </TouchableOpacity>
                </View>

                {waterData?.logs && waterData.logs.length > 0 && (
                  <View style={{ marginTop: 10 }}>
                    <TouchableOpacity onPress={() => setShowWaterLogs(!showWaterLogs)}>
                      <Text style={styles.waterToggleText}>
                        {showWaterLogs
                          ? 'Hide today’s hydration logs ▲'
                          : `View today’s logs (${waterData.logs.length}) ▼`}
                      </Text>
                    </TouchableOpacity>
                    {showWaterLogs &&
                      waterData.logs.map((log) => (
                        <View key={log.id} style={styles.waterLogRow}>
                          <Text style={styles.waterLogText}>
                            💧 {log.amount_ml} ml •{' '}
                            {new Date(log.logged_at).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </Text>
                          <TouchableOpacity onPress={() => handleDeleteWaterLog(log.id)}>
                            <Text style={styles.waterDeleteText}>Delete</Text>
                          </TouchableOpacity>
                        </View>
                      ))}
                  </View>
                )}
              </View>

              {/* Quick Action Banner */}
              <TouchableOpacity
                style={styles.analyzeBanner}
                onPress={() => setActiveTab('analyze')}
              >
                <Text style={styles.bannerEmoji}>📸</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.bannerTitle}>Analyze a New Plate</Text>
                  <Text style={styles.bannerSub}>
                    Snap a food photo or describe your meal for AI macros
                  </Text>
                </View>
                <Text style={styles.bannerArrow}>→</Text>
              </TouchableOpacity>

              {/* Recent Meals Section */}
              <View style={styles.recentSection}>
                <Text style={styles.sectionTitle}>Today's Logged Plates</Text>
                {todayData?.meals && todayData.meals.length > 0 ? (
                  todayData.meals.map((meal) => (
                    <TouchableOpacity
                      key={meal.id}
                      style={styles.mealCard}
                      onPress={() => handleOpenMealReport(meal)}
                    >
                      <View style={styles.mealLeft}>
                        <Text style={styles.mealIcon}>🍽️</Text>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.mealName}>{meal.meal_name}</Text>
                          <Text style={styles.mealSub}>
                            {meal.nutrition?.protein || 0}g Protein •{' '}
                            {meal.nutrition?.carbohydrates || 0}g Carbs • Tap for report
                          </Text>
                        </View>
                      </View>
                      <Text style={styles.mealCalories}>
                        {meal.nutrition?.calories || 0} kcal
                      </Text>
                    </TouchableOpacity>
                  ))
                ) : (
                  <View style={styles.emptyCard}>
                    <Text style={styles.emptyText}>
                      No plates logged yet today. Snap a photo to start!
                    </Text>
                  </View>
                )}
              </View>
            </View>
          )}

          {/* ----------------- ANALYZE TAB ----------------- */}
          {activeTab === 'analyze' && (
            <View style={styles.tabContent}>
              <View style={styles.card}>
                <Text style={styles.analyzeHeaderTitle}>AI Food Scanner</Text>
                <Text style={styles.analyzeHeaderSub}>
                  Take a photo, pick from gallery, or type your meal to calculate instant calories,
                  macros, micronutrients, and health insights.
                </Text>

                {analyzeError && (
                  <View style={[styles.errorBanner, { marginTop: 12, marginBottom: 0 }]}>
                    <Text style={styles.errorText}>⚠️ {analyzeError}</Text>
                  </View>
                )}

                {selectedImage ? (
                  <View style={styles.previewContainer}>
                    <Image source={{ uri: selectedImage.uri }} style={styles.previewImage} />
                    <TouchableOpacity
                      style={styles.changePhotoBtn}
                      onPress={() => setSelectedImage(null)}
                    >
                      <Text style={styles.changePhotoText}>✕ Remove Photo</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View style={styles.photoActionRow}>
                    <TouchableOpacity style={styles.photoBtn} onPress={handleTakePhoto}>
                      <Text style={styles.photoBtnIcon}>📷</Text>
                      <Text style={styles.photoBtnText}>Take Photo</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.photoBtn} onPress={handlePickFromGallery}>
                      <Text style={styles.photoBtnIcon}>🖼️</Text>
                      <Text style={styles.photoBtnText}>Pick Gallery</Text>
                    </TouchableOpacity>
                  </View>
                )}

                <View style={[styles.inputGroup, { marginTop: 16 }]}>
                  <Text style={styles.inputLabel}>Meal Description (Optional)</Text>
                  <TextInput
                    style={[styles.textInput, { height: 80, textAlignVertical: 'top' }]}
                    placeholder="e.g. 2 South Indian dosas with sambar and coconut chutney"
                    value={mealDescription}
                    onChangeText={setMealDescription}
                    multiline
                  />
                </View>

                <TouchableOpacity
                  style={[styles.primaryBtn, { marginTop: 12 }]}
                  onPress={handleAnalyzeMeal}
                  disabled={analyzing}
                >
                  {analyzing ? (
                    <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10 }}>
                      <ActivityIndicator color="#ffffff" style={{ marginRight: 8 }} />
                      <Text style={styles.primaryBtnText}>{LOADING_STEPS[loadingStep]}</Text>
                    </View>
                  ) : (
                    <Text style={styles.primaryBtnText}>✨ Analyze Plate with AI</Text>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* ----------------- HISTORY TAB ----------------- */}
          {activeTab === 'history' && (
            <View style={styles.tabContent}>
              <Text style={styles.sectionTitle}>Meal History Logs</Text>

              <TextInput
                style={styles.searchInput}
                placeholder="🔍 Search by meal name or ingredients..."
                value={historySearch}
                onChangeText={setHistorySearch}
              />

              {historyLoading ? (
                <ActivityIndicator color="#10b981" style={{ marginVertical: 20 }} />
              ) : mealsHistory.length > 0 ? (
                mealsHistory.map((meal) => (
                  <TouchableOpacity
                    key={meal.id}
                    style={styles.historyCard}
                    onPress={() => handleOpenMealReport(meal)}
                  >
                    <View style={styles.historyTopRow}>
                      <Text style={styles.historyName}>{meal.meal_name}</Text>
                      <Text style={styles.historyCalories}>
                        {meal.nutrition?.calories || 0} kcal
                      </Text>
                    </View>
                    <Text style={styles.historyDate}>
                      {new Date(meal.created_at).toLocaleDateString([], {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </Text>
                    <View style={styles.historyMacrosRow}>
                      <Text style={styles.historyMacro}>P: {meal.nutrition?.protein || 0}g</Text>
                      <Text style={styles.historyMacro}>
                        C: {meal.nutrition?.carbohydrates || 0}g
                      </Text>
                      <Text style={styles.historyMacro}>F: {meal.nutrition?.fat || 0}g</Text>
                      <Text style={styles.historyScore}>
                        {meal.insight?.health_score
                          ? `Score: ${meal.insight.health_score}`
                          : 'Non-Food'}
                      </Text>
                      <TouchableOpacity
                        onPress={() => handleDeleteMeal(meal.id)}
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                      >
                        <Text style={styles.historyDelete}>Delete</Text>
                      </TouchableOpacity>
                    </View>
                  </TouchableOpacity>
                ))
              ) : (
                <View style={styles.emptyCard}>
                  <Text style={styles.emptyText}>
                    {historySearch.trim()
                      ? `No meals matching "${historySearch}".`
                      : 'No meal records found in your log history.'}
                  </Text>
                </View>
              )}
            </View>
          )}

          {/* ----------------- PROFILE TAB ----------------- */}
          {activeTab === 'profile' && (
            <View style={styles.tabContent}>
              <View style={styles.card}>
                <Text style={styles.sectionTitle}>Profile & Daily Nutrition Targets</Text>
                <Text style={styles.analyzeHeaderSub}>
                  Customize your name, daily calorie intake goal, and macronutrient targets.
                </Text>

                <View style={[styles.inputGroup, { marginTop: 12 }]}>
                  <Text style={styles.inputLabel}>Full Name</Text>
                  <TextInput
                    style={styles.textInput}
                    value={profileName}
                    onChangeText={setProfileName}
                    autoCapitalize="words"
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Daily Calorie Goal (kcal)</Text>
                  <TextInput
                    style={styles.textInput}
                    value={calorieGoal}
                    onChangeText={setCalorieGoal}
                    keyboardType="numeric"
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Target Protein (grams)</Text>
                  <TextInput
                    style={styles.textInput}
                    value={proteinGoal}
                    onChangeText={setProteinGoal}
                    keyboardType="numeric"
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Target Carbohydrates (grams)</Text>
                  <TextInput
                    style={styles.textInput}
                    value={carbsGoal}
                    onChangeText={setCarbsGoal}
                    keyboardType="numeric"
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Target Fat (grams)</Text>
                  <TextInput
                    style={styles.textInput}
                    value={fatGoal}
                    onChangeText={setFatGoal}
                    keyboardType="numeric"
                  />
                </View>

                <View style={styles.inputGroup}>
                  <Text style={styles.inputLabel}>Target Fiber (grams)</Text>
                  <TextInput
                    style={styles.textInput}
                    value={fiberGoal}
                    onChangeText={setFiberGoal}
                    keyboardType="numeric"
                  />
                </View>

                <TouchableOpacity
                  style={styles.primaryBtn}
                  onPress={handleSaveProfile}
                  disabled={savingProfile}
                >
                  {savingProfile ? (
                    <ActivityIndicator color="#ffffff" />
                  ) : (
                    <Text style={styles.primaryBtnText}>Save Targets</Text>
                  )}
                </TouchableOpacity>
              </View>

              <View style={styles.card}>
                <Text style={styles.inputLabel}>Account Signed In</Text>
                <Text style={styles.accountEmail}>{user.email}</Text>

                <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                  <Text style={styles.logoutText}>Log Out of NutriGuide</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </ScrollView>

        {/* ----------------- BOTTOM TAB BAR ----------------- */}
        <View style={styles.tabBar}>
          <TouchableOpacity
            style={[styles.tabItem, activeTab === 'dashboard' && styles.tabItemActive]}
            onPress={() => setActiveTab('dashboard')}
          >
            <Text style={styles.tabIcon}>📊</Text>
            <Text style={[styles.tabLabel, activeTab === 'dashboard' && styles.tabLabelActive]}>
              Dashboard
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabItem, activeTab === 'analyze' && styles.tabItemActive]}
            onPress={() => setActiveTab('analyze')}
          >
            <Text style={styles.tabIcon}>📷</Text>
            <Text style={[styles.tabLabel, activeTab === 'analyze' && styles.tabLabelActive]}>
              Analyze
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabItem, activeTab === 'history' && styles.tabItemActive]}
            onPress={() => setActiveTab('history')}
          >
            <Text style={styles.tabIcon}>📜</Text>
            <Text style={[styles.tabLabel, activeTab === 'history' && styles.tabLabelActive]}>
              History
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tabItem, activeTab === 'profile' && styles.tabItemActive]}
            onPress={() => setActiveTab('profile')}
          >
            <Text style={styles.tabIcon}>👤</Text>
            <Text style={[styles.tabLabel, activeTab === 'profile' && styles.tabLabelActive]}>
              Profile
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  };

  return <SafeAreaProvider>{renderContent()}</SafeAreaProvider>;
}

// -------------------------------------------------------------
// STYLES
// -------------------------------------------------------------
const styles = StyleSheet.create({
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 15,
    fontWeight: '600',
    color: '#64748b',
  },
  authContainer: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  authScroll: {
    padding: 24,
    justifyContent: 'center',
    minHeight: '100%',
  },
  authHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logoBadge: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: '#ecfdf5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  logoEmoji: {
    fontSize: 30,
  },
  appTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.5,
  },
  appSubtitle: {
    fontSize: 13,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 6,
    paddingHorizontal: 20,
  },
  formCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  inputGroup: {
    marginBottom: 14,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  forgotLink: {
    fontSize: 12,
    fontWeight: '700',
    color: '#10b981',
  },
  textInput: {
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: '#0f172a',
  },
  passwordRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eyeBtn: {
    position: 'absolute',
    right: 12,
    padding: 6,
  },
  eyeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748b',
  },
  primaryBtn: {
    backgroundColor: '#10b981',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#10b981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
  },
  primaryBtnText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '800',
  },
  errorBanner: {
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fecaca',
    borderRadius: 14,
    padding: 12,
    marginBottom: 16,
  },
  errorText: {
    color: '#b91c1c',
    fontSize: 13,
    fontWeight: '600',
  },
  inlineActionBtn: {
    marginTop: 8,
    backgroundColor: '#ffffff',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#fca5a5',
  },
  inlineActionText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#b91c1c',
  },
  successBanner: {
    backgroundColor: '#ecfdf5',
    borderWidth: 1,
    borderColor: '#a7f3d0',
    borderRadius: 14,
    padding: 12,
    marginBottom: 16,
  },
  successText: {
    color: '#047857',
    fontSize: 13,
    fontWeight: '700',
  },
  authFooter: {
    marginTop: 20,
    alignItems: 'center',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
    color: '#64748b',
  },
  footerLink: {
    fontSize: 13,
    fontWeight: '800',
    color: '#10b981',
  },

  // App Layout Styles
  appContainer: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  appHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 14,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  welcomeSuper: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94a3b8',
    textTransform: 'uppercase',
  },
  welcomeName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0f172a',
  },
  avatarBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#10b981',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 95,
  },
  tabContent: {
    gap: 14,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#10b981',
    backgroundColor: '#ecfdf5',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  cardSuper: {
    fontSize: 11,
    fontWeight: '800',
    color: '#94a3b8',
    letterSpacing: 0.5,
  },
  calorieRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginVertical: 6,
  },
  calorieCurrent: {
    fontSize: 32,
    fontWeight: '900',
    color: '#0f172a',
  },
  calorieGoal: {
    fontSize: 14,
    color: '#64748b',
    marginLeft: 6,
    fontWeight: '600',
  },
  progressBarBg: {
    height: 10,
    backgroundColor: '#f1f5f9',
    borderRadius: 5,
    overflow: 'hidden',
    marginTop: 4,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#10b981',
    borderRadius: 5,
  },
  kpiRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  kpiBox: {
    flex: 1,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  kpiValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0f172a',
  },
  kpiLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748b',
    marginTop: 2,
  },
  macroPillRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    gap: 8,
  },
  macroPill: {
    alignItems: 'center',
    flex: 1,
  },
  macroPillName: {
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  macroPillVal: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f172a',
    marginTop: 2,
  },
  macroPillTarget: {
    fontSize: 10,
    color: '#94a3b8',
    marginTop: 1,
    marginBottom: 4,
  },
  miniBarBg: {
    width: '100%',
    height: 5,
    backgroundColor: '#f1f5f9',
    borderRadius: 3,
    overflow: 'hidden',
  },
  miniBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  chartSubText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748b',
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 110,
    marginTop: 12,
    paddingTop: 12,
  },
  chartCol: {
    flex: 1,
    alignItems: 'center',
    height: '100%',
  },
  chartVal: {
    fontSize: 9,
    color: '#64748b',
    fontWeight: '700',
    height: 14,
  },
  chartBarTrack: {
    flex: 1,
    width: 18,
    backgroundColor: '#f1f5f9',
    borderRadius: 6,
    justifyContent: 'flex-end',
    overflow: 'hidden',
    marginVertical: 4,
  },
  chartBarFill: {
    width: '100%',
    borderRadius: 6,
  },
  chartDay: {
    fontSize: 10,
    fontWeight: '700',
    color: '#64748b',
  },
  waterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  waterCount: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0284c7',
  },
  waterBtnRow: {
    flexDirection: 'row',
    gap: 8,
  },
  waterBtn: {
    flex: 1,
    backgroundColor: '#e0f2fe',
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  waterBtnText: {
    color: '#0284c7',
    fontSize: 12,
    fontWeight: '800',
  },
  customWaterRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  customWaterInput: {
    flex: 1,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 13,
    color: '#0f172a',
  },
  customWaterBtn: {
    backgroundColor: '#0284c7',
    borderRadius: 12,
    paddingHorizontal: 18,
    justifyContent: 'center',
  },
  customWaterBtnText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '800',
  },
  waterToggleText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0284c7',
    marginTop: 4,
  },
  waterLogRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  waterLogText: {
    fontSize: 12,
    color: '#475569',
    fontWeight: '600',
  },
  waterDeleteText: {
    fontSize: 12,
    color: '#ef4444',
    fontWeight: '700',
  },
  analyzeBanner: {
    backgroundColor: '#0f172a',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bannerEmoji: {
    fontSize: 28,
    marginRight: 12,
  },
  bannerTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
  },
  bannerSub: {
    color: '#94a3b8',
    fontSize: 11,
    marginTop: 2,
  },
  bannerArrow: {
    color: '#10b981',
    fontSize: 22,
    fontWeight: '900',
    marginLeft: 8,
  },
  recentSection: {
    marginTop: 6,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 10,
  },
  mealCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 14,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  mealLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  mealIcon: {
    fontSize: 22,
    marginRight: 10,
  },
  mealName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
  },
  mealSub: {
    fontSize: 11,
    color: '#94a3b8',
    marginTop: 2,
  },
  mealCalories: {
    fontSize: 13,
    fontWeight: '800',
    color: '#10b981',
    marginLeft: 8,
  },
  emptyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  emptyText: {
    color: '#94a3b8',
    fontSize: 13,
    textAlign: 'center',
  },

  // Analyze Tab Styles
  analyzeHeaderTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#0f172a',
  },
  analyzeHeaderSub: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
    lineHeight: 18,
  },
  photoActionRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  photoBtn: {
    flex: 1,
    backgroundColor: '#f0fdf4',
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: '#86efac',
    borderRadius: 16,
    paddingVertical: 24,
    alignItems: 'center',
  },
  photoBtnIcon: {
    fontSize: 32,
    marginBottom: 6,
  },
  photoBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#166534',
  },
  previewContainer: {
    marginTop: 16,
    alignItems: 'center',
  },
  previewImage: {
    width: '100%',
    height: 220,
    borderRadius: 16,
  },
  changePhotoBtn: {
    marginTop: 8,
    backgroundColor: '#fef2f2',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  changePhotoText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#ef4444',
  },

  // Report Screen Styles
  reportTopBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  backBtn: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#f1f5f9',
    borderRadius: 10,
  },
  backBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
  },
  deleteOutlineBtn: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#fef2f2',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  deleteOutlineText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#ef4444',
  },
  reportCard: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  reportSuper: {
    fontSize: 11,
    fontWeight: '800',
    color: '#10b981',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  reportTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0f172a',
    marginTop: 4,
    marginBottom: 6,
  },
  reportDesc: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 12,
  },
  reportImage: {
    width: '100%',
    height: 200,
    borderRadius: 16,
    marginBottom: 14,
  },
  scoreBadge: {
    padding: 14,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  scoreNumber: {
    fontSize: 24,
    fontWeight: '900',
  },
  scoreSub: {
    fontSize: 11,
    fontWeight: '600',
    color: '#64748b',
    marginTop: 2,
  },
  sectionHeader: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0f172a',
    marginBottom: 8,
  },
  macroGrid: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  macroBox: {
    flex: 1,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    padding: 10,
    alignItems: 'center',
  },
  macroVal: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0f172a',
  },
  macroLbl: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748b',
    marginTop: 2,
  },
  foodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    padding: 10,
    borderRadius: 12,
    marginBottom: 6,
  },
  foodName: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0f172a',
  },
  foodQty: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 2,
  },
  foodCal: {
    fontSize: 13,
    fontWeight: '800',
    color: '#10b981',
    marginLeft: 8,
  },
  microGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  microBox: {
    width: '23%',
    backgroundColor: '#f8fafc',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 4,
    alignItems: 'center',
  },
  microVal: {
    fontSize: 12,
    fontWeight: '800',
    color: '#0f172a',
  },
  microLbl: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748b',
    marginTop: 2,
  },
  insightBox: {
    backgroundColor: '#f0fdf4',
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
  },
  insightTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#166534',
    marginBottom: 4,
  },
  insightText: {
    fontSize: 12,
    color: '#15803d',
    lineHeight: 18,
  },
  recsBox: {
    backgroundColor: '#f8fafc',
    padding: 14,
    borderRadius: 14,
    marginBottom: 16,
  },
  recsTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#334155',
    marginBottom: 6,
  },
  recItem: {
    fontSize: 12,
    color: '#475569',
    marginBottom: 4,
    lineHeight: 18,
  },

  // History Tab Styles
  searchInput: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 13,
    color: '#0f172a',
  },
  historyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  historyTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0f172a',
    flex: 1,
  },
  historyCalories: {
    fontSize: 14,
    fontWeight: '800',
    color: '#10b981',
    marginLeft: 8,
  },
  historyDate: {
    fontSize: 11,
    color: '#94a3b8',
    marginTop: 2,
    marginBottom: 8,
  },
  historyMacrosRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingTop: 8,
  },
  historyMacro: {
    fontSize: 11,
    color: '#64748b',
    fontWeight: '600',
  },
  historyScore: {
    fontSize: 11,
    fontWeight: '700',
    color: '#10b981',
    marginLeft: 'auto',
  },
  historyDelete: {
    fontSize: 11,
    fontWeight: '700',
    color: '#ef4444',
  },

  // Profile Tab Styles
  accountEmail: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
    marginTop: 4,
    marginBottom: 16,
  },
  logoutBtn: {
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fecaca',
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
  },
  logoutText: {
    color: '#ef4444',
    fontSize: 13,
    fontWeight: '700',
  },

  // Bottom Tab Bar
  tabBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
    paddingVertical: 10,
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 4,
    borderRadius: 12,
  },
  tabItemActive: {
    backgroundColor: '#ecfdf5',
  },
  tabIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#94a3b8',
  },
  tabLabelActive: {
    color: '#10b981',
    fontWeight: '800',
  },
});
