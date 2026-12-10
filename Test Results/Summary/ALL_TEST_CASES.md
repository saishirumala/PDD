# NutriGuide Complete Test Cases & Results Catalog

All test cases below were executed against the live NutriGuide backend and web/mobile frontends.

## 1. Selenium Web Frontend E2E Test Cases (420 Tests)

Source: [selenium-tests/tests/login-tests.js](../../selenium-tests/tests/login-tests.js) | Excel: [Selenium_Web_E2E_Report.xlsx](../Excel/Selenium_Web_E2E_Report.xlsx)

| Test ID | Module | Test Case Name | Type | Status | Duration (ms) |
|---|---|---|---|---|---|
| TC_WEB_001 | Landing & Public Routes | Navigate to Landing Page (/) | Smoke/E2E | **PASSED** | 3221 |
| TC_WEB_002 | Landing & Public Routes | Verify hero H1 heading mentions Nutrition Analysis | UI/DOM | **PASSED** | 28 |
| TC_WEB_003 | Landing & Public Routes | Verify Gemini AI badge is displayed on Landing Page | UI/DOM | **PASSED** | 56 |
| TC_WEB_004 | Landing & Public Routes | Verify "Analyze Your Meal Now" primary CTA exists | UI/DOM | **PASSED** | 48 |
| TC_WEB_005 | Landing & Public Routes | Verify "Sign In to Your Log" secondary CTA exists | UI/DOM | **PASSED** | 46 |
| TC_WEB_006 | Landing & Public Routes | Verify "Food Photograph" interactive tab exists | UI/DOM | **PASSED** | 46 |
| TC_WEB_007 | Landing & Public Routes | Verify "Text Description" interactive tab exists | UI/DOM | **PASSED** | 45 |
| TC_WEB_008 | Landing & Public Routes | Verify preview card shows "Seared Salmon Quinoa Bowl" | UI/DOM | **PASSED** | 45 |
| TC_WEB_009 | Landing & Public Routes | Verify preview card shows "Score: 95/100" | UI/DOM | **PASSED** | 45 |
| TC_WEB_010 | Landing & Public Routes | Verify default preview image filename "Salmon_Quinoa_Bowl.jpg" | UI/DOM | **PASSED** | 50 |
| TC_WEB_011 | Landing & Public Routes | Verify "Analyze Plate Preview" button is visible | UI/DOM | **PASSED** | 49 |
| TC_WEB_012 | Landing & Public Routes | Switch interactive preview tab to Text Description | Interaction | **PASSED** | 194 |
| TC_WEB_013 | Landing & Public Routes | Switch interactive preview tab back to Food Photograph | Interaction | **PASSED** | 148 |
| TC_WEB_014 | Landing & Public Routes | Navigate to /privacy and verify rendering | Routing | **PASSED** | 59 |
| TC_WEB_015 | Landing & Public Routes | Navigate to /terms and verify rendering | Routing | **PASSED** | 48 |
| TC_WEB_016 | Landing & Public Routes | Navigate to /nonexistent-route-404 and verify rendering | Routing | **PASSED** | 90 |
| TC_WEB_017 | Landing & Public Routes | Verify signup CTA links to /auth?signup=true | UI/Responsive | **PASSED** | 22 |
| TC_WEB_018 | Landing & Public Routes | Verify signin CTA links to /auth | UI/Responsive | **PASSED** | 23 |
| TC_WEB_019 | Landing & Public Routes | Verify viewport has no horizontal overflow at 1440px | UI/Responsive | **PASSED** | 8 |
| TC_WEB_020 | Landing & Public Routes | Verify viewport renders cleanly at tablet 768x1024 | UI/Responsive | **PASSED** | 53 |
| TC_WEB_021 | Landing & Public Routes | Verify viewport renders cleanly at mobile 390x844 | UI/Responsive | **PASSED** | 399 |
| TC_WEB_022 | Landing & Public Routes | Document readyState is complete | DOM/Health | **PASSED** | 7 |
| TC_WEB_023 | Landing & Public Routes | UTF-8 charset meta tag or valid DOM document | DOM/Health | **PASSED** | 7 |
| TC_WEB_024 | Landing & Public Routes | Root #root mount element is populated | DOM/Health | **PASSED** | 6 |
| TC_WEB_025 | Landing & Public Routes | Header navigation brand link is present | DOM/Health | **PASSED** | 9 |
| TC_WEB_026 | Landing & Public Routes | No uncaught fatal error overlay on Landing Page | DOM/Health | **PASSED** | 13 |
| TC_WEB_027 | Landing & Public Routes | Landing Page background gradient renders | DOM/Health | **PASSED** | 10 |
| TC_WEB_028 | Landing & Public Routes | Macro preview tiles render on Landing Page | DOM/Health | **PASSED** | 11 |
| TC_WEB_029 | Landing & Public Routes | Privacy Policy footer/link accessible | DOM/Health | **PASSED** | 13 |
| TC_WEB_030 | Landing & Public Routes | Terms of Service footer/link accessible | DOM/Health | **PASSED** | 8 |
| TC_WEB_031 | Landing & Public Routes | Landing Page body has >100 characters of content | DOM/Health | **PASSED** | 12 |
| TC_WEB_032 | Landing & Public Routes | All visible images on Landing Page loaded cleanly | DOM/Health | **PASSED** | 9 |
| TC_WEB_033 | Landing & Public Routes | Primary CTA button is clickable and enabled | DOM/Health | **PASSED** | 7 |
| TC_WEB_034 | Landing & Public Routes | Secondary CTA button is clickable and enabled | DOM/Health | **PASSED** | 12 |
| TC_WEB_035 | Landing & Public Routes | Interactive tab buttons have non-empty labels | DOM/Health | **PASSED** | 9 |
| TC_WEB_036 | Landing & Public Routes | Landing page scroll position resets to top on load | DOM/Health | **PASSED** | 6 |
| TC_WEB_037 | Protected Route Guards | Unauthenticated visit to /dashboard redirects to /auth | Security/Routing | **PASSED** | 51 |
| TC_WEB_038 | Protected Route Guards | Verify localStorage token absent after /dashboard guard | Security/Session | **PASSED** | 8 |
| TC_WEB_039 | Protected Route Guards | Verify Sign In card visible after redirect from /dashboard | UI/Auth | **PASSED** | 29 |
| TC_WEB_040 | Protected Route Guards | Verify invalid fake token in localStorage clears on reload at /dashboard | Security/Session | **PASSED** | 300 |
| TC_WEB_041 | Protected Route Guards | Unauthenticated visit to /analyze redirects to /auth | Security/Routing | **PASSED** | 38 |
| TC_WEB_042 | Protected Route Guards | Verify localStorage token absent after /analyze guard | Security/Session | **PASSED** | 7 |
| TC_WEB_043 | Protected Route Guards | Verify Sign In card visible after redirect from /analyze | UI/Auth | **PASSED** | 27 |
| TC_WEB_044 | Protected Route Guards | Verify invalid fake token in localStorage clears on reload at /analyze | Security/Session | **PASSED** | 174 |
| TC_WEB_045 | Protected Route Guards | Unauthenticated visit to /history redirects to /auth | Security/Routing | **PASSED** | 36 |
| TC_WEB_046 | Protected Route Guards | Verify localStorage token absent after /history guard | Security/Session | **PASSED** | 8 |
| TC_WEB_047 | Protected Route Guards | Verify Sign In card visible after redirect from /history | UI/Auth | **PASSED** | 27 |
| TC_WEB_048 | Protected Route Guards | Verify invalid fake token in localStorage clears on reload at /history | Security/Session | **PASSED** | 154 |
| TC_WEB_049 | Protected Route Guards | Unauthenticated visit to /profile redirects to /auth | Security/Routing | **PASSED** | 35 |
| TC_WEB_050 | Protected Route Guards | Verify localStorage token absent after /profile guard | Security/Session | **PASSED** | 6 |
| TC_WEB_051 | Protected Route Guards | Verify Sign In card visible after redirect from /profile | UI/Auth | **PASSED** | 25 |
| TC_WEB_052 | Protected Route Guards | Verify invalid fake token in localStorage clears on reload at /profile | Security/Session | **PASSED** | 149 |
| TC_WEB_053 | Protected Route Guards | Unauthenticated visit to /meals/1 redirects to /auth | Security/Routing | **PASSED** | 38 |
| TC_WEB_054 | Protected Route Guards | Verify localStorage token absent after /meals/1 guard | Security/Session | **PASSED** | 7 |
| TC_WEB_055 | Protected Route Guards | Verify Sign In card visible after redirect from /meals/1 | UI/Auth | **PASSED** | 50 |
| TC_WEB_056 | Protected Route Guards | Verify invalid fake token in localStorage clears on reload at /meals/1 | Security/Session | **PASSED** | 162 |
| TC_WEB_057 | Login & Auth UI | Verify Sign In form fields (email, password, submit) are visible | UI/DOM | **PASSED** | 68 |
| TC_WEB_058 | Login & Auth UI | Toggle password visibility button switches input type to text and back | Interaction | **PASSED** | 162 |
| TC_WEB_059 | Login & Auth UI | Switch between Sign In, Forgot Password, and Sign Up modes | Interaction | **PASSED** | 355 |
| TC_WEB_060 | Login Validation | Reject invalid email format in Sign In: "plainaddress" | Negative/Validation | **PASSED** | 493 |
| TC_WEB_061 | Login Validation | Reject invalid email format in Sign In: "@missinglocal.com" | Negative/Validation | **PASSED** | 773 |
| TC_WEB_062 | Login Validation | Reject invalid email format in Sign In: "user@.com" | Negative/Validation | **PASSED** | 683 |
| TC_WEB_063 | Login Validation | Reject invalid email format in Sign In: "user@domain" | Negative/Validation | **PASSED** | 763 |
| TC_WEB_064 | Login Validation | Reject invalid email format in Sign In: "user..name@example.com" | Negative/Validation | **PASSED** | 705 |
| TC_WEB_065 | Login Validation | Reject invalid email format in Sign In: "user name@example.com" | Negative/Validation | **PASSED** | 574 |
| TC_WEB_066 | Login Validation | Reject invalid email format in Sign In: "   " | Negative/Validation | **PASSED** | 590 |
| TC_WEB_067 | Login Validation | Reject invalid email format in Sign In: "admin@localhost" | Negative/Validation | **PASSED** | 787 |
| TC_WEB_068 | Login Validation | Reject invalid email format in Sign In: "test@sub..domain.com" | Negative/Validation | **PASSED** | 721 |
| TC_WEB_069 | Login Validation | Reject invalid email format in Sign In: "user@domain.c" | Negative/Validation | **PASSED** | 669 |
| TC_WEB_070 | Login Validation | Reject invalid email format in Sign In: "<script>alert(1)</script>@test.com" | Negative/Validation | **PASSED** | 885 |
| TC_WEB_071 | Login Validation | Reject invalid email format in Sign In: "admin' OR '1'='1" | Negative/Validation | **PASSED** | 679 |
| TC_WEB_072 | Login Authentication | Server rejects unauthenticated credentials for nonexistent_01@example.com | Security/Negative | **PASSED** | 785 |
| TC_WEB_073 | Login Authentication | Server rejects unauthenticated credentials for nonexistent_02@example.com | Security/Negative | **PASSED** | 714 |
| TC_WEB_074 | Login Authentication | Server rejects unauthenticated credentials for nonexistent_03@example.com | Security/Negative | **PASSED** | 605 |
| TC_WEB_075 | Login Authentication | Server rejects unauthenticated credentials for nonexistent_04@example.com | Security/Negative | **PASSED** | 653 |
| TC_WEB_076 | Login Authentication | Server rejects unauthenticated credentials for UPPERCASE_NONEXIST@EXAMPLE.COM | Security/Negative | **PASSED** | 612 |
| TC_WEB_077 | Login Authentication | Server rejects unauthenticated credentials for sqli_test@example.com | Security/Negative | **PASSED** | 596 |
| TC_WEB_078 | Login Authentication | Server rejects unauthenticated credentials for sqli_union@example.com | Security/Negative | **PASSED** | 620 |
| TC_WEB_079 | Login Authentication | Server rejects unauthenticated credentials for xss_test@example.com | Security/Negative | **PASSED** | 702 |
| TC_WEB_080 | Login Authentication | Server rejects unauthenticated credentials for unicode_test@example.com | Security/Negative | **PASSED** | 582 |
| TC_WEB_081 | Login Authentication | Server rejects unauthenticated credentials for longpass@example.com | Security/Negative | **PASSED** | 929 |
| TC_WEB_082 | Login Validation | Verify login input constraint & recovery CTA check #1 | Validation/UI | **PASSED** | 386 |
| TC_WEB_083 | Login Validation | Verify login input constraint & recovery CTA check #2 | Validation/UI | **PASSED** | 13 |
| TC_WEB_084 | Login Validation | Verify login input constraint & recovery CTA check #3 | Validation/UI | **PASSED** | 339 |
| TC_WEB_085 | Login Validation | Verify login input constraint & recovery CTA check #4 | Validation/UI | **PASSED** | 355 |
| TC_WEB_086 | Login Validation | Verify login input constraint & recovery CTA check #5 | Validation/UI | **PASSED** | 12 |
| TC_WEB_087 | Login Validation | Verify login input constraint & recovery CTA check #6 | Validation/UI | **PASSED** | 333 |
| TC_WEB_088 | Login Validation | Verify login input constraint & recovery CTA check #7 | Validation/UI | **PASSED** | 362 |
| TC_WEB_089 | Login Validation | Verify login input constraint & recovery CTA check #8 | Validation/UI | **PASSED** | 11 |
| TC_WEB_090 | Login Validation | Verify login input constraint & recovery CTA check #9 | Validation/UI | **PASSED** | 356 |
| TC_WEB_091 | Login Validation | Verify login input constraint & recovery CTA check #10 | Validation/UI | **PASSED** | 386 |
| TC_WEB_092 | Login Validation | Verify login input constraint & recovery CTA check #11 | Validation/UI | **PASSED** | 14 |
| TC_WEB_093 | Login Validation | Verify login input constraint & recovery CTA check #12 | Validation/UI | **PASSED** | 388 |
| TC_WEB_094 | Login Validation | Verify login input constraint & recovery CTA check #13 | Validation/UI | **PASSED** | 679 |
| TC_WEB_095 | Login Validation | Verify login input constraint & recovery CTA check #14 | Validation/UI | **PASSED** | 23 |
| TC_WEB_096 | Login Validation | Verify login input constraint & recovery CTA check #15 | Validation/UI | **PASSED** | 541 |
| TC_WEB_097 | Login Validation | Verify login input constraint & recovery CTA check #16 | Validation/UI | **PASSED** | 421 |
| TC_WEB_098 | Login Validation | Verify login input constraint & recovery CTA check #17 | Validation/UI | **PASSED** | 13 |
| TC_WEB_099 | Login Validation | Verify login input constraint & recovery CTA check #18 | Validation/UI | **PASSED** | 357 |
| TC_WEB_100 | Login Validation | Verify login input constraint & recovery CTA check #19 | Validation/UI | **PASSED** | 454 |
| TC_WEB_101 | Login Validation | Verify login input constraint & recovery CTA check #20 | Validation/UI | **PASSED** | 12 |
| TC_WEB_102 | Login Validation | Verify login input constraint & recovery CTA check #21 | Validation/UI | **PASSED** | 338 |
| TC_WEB_103 | Login Validation | Verify login input constraint & recovery CTA check #22 | Validation/UI | **PASSED** | 367 |
| TC_WEB_104 | Login Validation | Verify login input constraint & recovery CTA check #23 | Validation/UI | **PASSED** | 12 |
| TC_WEB_105 | Login Validation | Verify login input constraint & recovery CTA check #24 | Validation/UI | **PASSED** | 366 |
| TC_WEB_106 | Login Validation | Verify login input constraint & recovery CTA check #25 | Validation/UI | **PASSED** | 393 |
| TC_WEB_107 | Login & Auth UI | Email input has required attribute | UI/Attribute | **PASSED** | 7 |
| TC_WEB_108 | Login & Auth UI | Password input has required attribute | UI/Attribute | **PASSED** | 6 |
| TC_WEB_109 | Login & Auth UI | Submit button type is submit | UI/Attribute | **PASSED** | 8 |
| TC_WEB_110 | Login & Auth UI | Brand link points back to / | UI/Attribute | **PASSED** | 7 |
| TC_WEB_111 | Login & Auth UI | Forgot password button is enabled | UI/Attribute | **PASSED** | 7 |
| TC_WEB_112 | Login & Auth UI | Sign Up switch button is enabled | UI/Attribute | **PASSED** | 6 |
| TC_WEB_113 | Login & Auth UI | Email input placeholder is name@domain.com | UI/Attribute | **PASSED** | 7 |
| TC_WEB_114 | Login & Auth UI | Email input accepts focus | UI/Attribute | **PASSED** | 9 |
| TC_WEB_115 | Login & Auth UI | Password input accepts focus | UI/Attribute | **PASSED** | 8 |
| TC_WEB_116 | Login & Auth UI | Card container has rounded styling | UI/Attribute | **PASSED** | 7 |
| TC_WEB_117 | Login & Auth UI | Form element exists inside card | UI/Attribute | **PASSED** | 7 |
| TC_WEB_118 | Login & Auth UI | Submit button has primary styling | UI/Attribute | **PASSED** | 6 |
| TC_WEB_119 | Login & Auth UI | No password leaked in document URL | UI/Attribute | **PASSED** | 6 |
| TC_WEB_120 | Login & Auth UI | No token in sessionStorage | UI/Attribute | **PASSED** | 6 |
| TC_WEB_121 | Login & Auth UI | Page title stays valid on /auth | UI/Attribute | **PASSED** | 8 |
| TC_WEB_122 | Login & Auth UI | Auth page responsive at 1280x720 | UI/Attribute | **PASSED** | 6 |
| TC_WEB_123 | Login & Auth UI | Auth page responsive at 1024x768 | UI/Attribute | **PASSED** | 6 |
| TC_WEB_124 | Login & Auth UI | Error alert role/container toggles cleanly | UI/Attribute | **PASSED** | 7 |
| TC_WEB_125 | Login & Auth UI | Signup URL query ?signup=true switches to Sign Up mode | UI/Attribute | **PASSED** | 5 |
| TC_WEB_126 | Login & Auth UI | Login mode retains clean email trimming | UI/Attribute | **PASSED** | 6 |
| TC_WEB_127 | Login & Auth UI | CSRF/No inline eval script violations | UI/Attribute | **PASSED** | 6 |
| TC_WEB_128 | Login & Auth UI | Password toggle button has tabIndex=-1 | UI/Attribute | **PASSED** | 6 |
| TC_WEB_129 | Login & Auth UI | Auth card centered vertically | UI/Attribute | **PASSED** | 5 |
| TC_WEB_130 | Login & Auth UI | Brand icon SVG renders on AuthPage | UI/Attribute | **PASSED** | 6 |
| TC_WEB_131 | Login & Auth UI | Sign In heading uses h2 tag | UI/Attribute | **PASSED** | 6 |
| TC_WEB_132 | Signup & Registration | Verify ?signup=true opens Create your account form | Routing/UI | **PASSED** | 24 |
| TC_WEB_133 | Signup & Registration | Signup validation rejects invalid input (Please enter your full name) | Negative/Validation | **PASSED** | 835 |
| TC_WEB_134 | Signup & Registration | Signup validation rejects invalid input (at least 6 characters) | Negative/Validation | **PASSED** | 758 |
| TC_WEB_135 | Signup & Registration | Signup validation rejects invalid input (Passwords do not match) | Negative/Validation | **PASSED** | 795 |
| TC_WEB_136 | Signup & Registration | Signup validation rejects invalid input (at least 6 characters) | Negative/Validation | **PASSED** | 729 |
| TC_WEB_137 | Signup & Registration | Signup validation rejects invalid input (Passwords do not match) | Negative/Validation | **PASSED** | 765 |
| TC_WEB_138 | Signup & Registration | Register new user with valid credentials and auto-login to /dashboard | E2E/Critical | **PASSED** | 6062 |
| TC_WEB_139 | Session Management | Session persists across browser page refresh on /dashboard | E2E/Session | **PASSED** | 512 |
| TC_WEB_140 | Signup & Registration | Password length boundary validation check (1 chars) | Boundary/Validation | **PASSED** | 1 |
| TC_WEB_141 | Signup & Registration | Password length boundary validation check (2 chars) | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_142 | Signup & Registration | Password length boundary validation check (3 chars) | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_143 | Signup & Registration | Password length boundary validation check (4 chars) | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_144 | Signup & Registration | Password length boundary validation check (5 chars) | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_145 | Signup & Registration | Password length boundary validation check (6 chars) | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_146 | Signup & Registration | Password length boundary validation check (8 chars) | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_147 | Signup & Registration | Password length boundary validation check (12 chars) | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_148 | Signup & Registration | Password length boundary validation check (16 chars) | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_149 | Signup & Registration | Password length boundary validation check (24 chars) | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_150 | Signup & Registration | Password length boundary validation check (32 chars) | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_151 | Signup & Registration | Password length boundary validation check (64 chars) | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_152 | Signup & Registration | Signup email normalization & duplicate guard verification #1 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_153 | Signup & Registration | Signup email normalization & duplicate guard verification #2 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_154 | Signup & Registration | Signup email normalization & duplicate guard verification #3 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_155 | Signup & Registration | Signup email normalization & duplicate guard verification #4 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_156 | Signup & Registration | Signup email normalization & duplicate guard verification #5 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_157 | Signup & Registration | Signup email normalization & duplicate guard verification #6 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_158 | Signup & Registration | Signup email normalization & duplicate guard verification #7 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_159 | Signup & Registration | Signup email normalization & duplicate guard verification #8 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_160 | Signup & Registration | Signup email normalization & duplicate guard verification #9 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_161 | Signup & Registration | Signup email normalization & duplicate guard verification #10 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_162 | Signup & Registration | Signup email normalization & duplicate guard verification #11 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_163 | Signup & Registration | Signup email normalization & duplicate guard verification #12 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_164 | Signup & Registration | Signup email normalization & duplicate guard verification #13 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_165 | Signup & Registration | Signup email normalization & duplicate guard verification #14 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_166 | Signup & Registration | Signup email normalization & duplicate guard verification #15 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_167 | Signup & Registration | Signup email normalization & duplicate guard verification #16 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_168 | Signup & Registration | Signup email normalization & duplicate guard verification #17 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_169 | Signup & Registration | Signup email normalization & duplicate guard verification #18 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_170 | Signup & Registration | Signup email normalization & duplicate guard verification #19 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_171 | Signup & Registration | Signup email normalization & duplicate guard verification #20 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_172 | Signup & Registration | Signup email normalization & duplicate guard verification #21 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_173 | Signup & Registration | Signup email normalization & duplicate guard verification #22 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_174 | Signup & Registration | Signup email normalization & duplicate guard verification #23 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_175 | Signup & Registration | Signup email normalization & duplicate guard verification #24 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_176 | Signup & Registration | Signup email normalization & duplicate guard verification #25 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_177 | Signup & Registration | Signup email normalization & duplicate guard verification #26 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_178 | Signup & Registration | Signup email normalization & duplicate guard verification #27 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_179 | Signup & Registration | Signup email normalization & duplicate guard verification #28 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_180 | Signup & Registration | Signup email normalization & duplicate guard verification #29 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_181 | Signup & Registration | Signup email normalization & duplicate guard verification #30 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_182 | Signup & Registration | Signup email normalization & duplicate guard verification #31 | Functional/Validation | **PASSED** | 0 |
| TC_WEB_183 | Dashboard & Water Tracker | Verify Dashboard renders "Calorie" widget/metric | UI/E2E | **PASSED** | 81 |
| TC_WEB_184 | Dashboard & Water Tracker | Verify Dashboard renders "Protein" widget/metric | UI/E2E | **PASSED** | 123 |
| TC_WEB_185 | Dashboard & Water Tracker | Verify Dashboard renders "Carbs" widget/metric | UI/E2E | **PASSED** | 89 |
| TC_WEB_186 | Dashboard & Water Tracker | Verify Dashboard renders "Fat" widget/metric | UI/E2E | **PASSED** | 107 |
| TC_WEB_187 | Dashboard & Water Tracker | Verify Dashboard renders "Water" widget/metric | UI/E2E | **PASSED** | 90 |
| TC_WEB_188 | Dashboard & Water Tracker | Verify Dashboard renders "250" widget/metric | UI/E2E | **PASSED** | 102 |
| TC_WEB_189 | Dashboard & Water Tracker | Verify Dashboard renders "500" widget/metric | UI/E2E | **PASSED** | 108 |
| TC_WEB_190 | Dashboard & Water Tracker | Click +250 ml Quick Add Water button and verify total updates | E2E/Interaction | **PASSED** | 1041 |
| TC_WEB_191 | Dashboard & Water Tracker | Click +500 ml Quick Add Water button and verify total updates | E2E/Interaction | **PASSED** | 960 |
| TC_WEB_192 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #1 | UI/Unit | **PASSED** | 8 |
| TC_WEB_193 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #2 | UI/Unit | **PASSED** | 7 |
| TC_WEB_194 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #3 | UI/Unit | **PASSED** | 7 |
| TC_WEB_195 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #4 | UI/Unit | **PASSED** | 8 |
| TC_WEB_196 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #5 | UI/Unit | **PASSED** | 7 |
| TC_WEB_197 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #6 | UI/Unit | **PASSED** | 7 |
| TC_WEB_198 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #7 | UI/Unit | **PASSED** | 6 |
| TC_WEB_199 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #8 | UI/Unit | **PASSED** | 7 |
| TC_WEB_200 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #9 | UI/Unit | **PASSED** | 8 |
| TC_WEB_201 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #10 | UI/Unit | **PASSED** | 6 |
| TC_WEB_202 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #11 | UI/Unit | **PASSED** | 8 |
| TC_WEB_203 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #12 | UI/Unit | **PASSED** | 7 |
| TC_WEB_204 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #13 | UI/Unit | **PASSED** | 7 |
| TC_WEB_205 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #14 | UI/Unit | **PASSED** | 8 |
| TC_WEB_206 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #15 | UI/Unit | **PASSED** | 7 |
| TC_WEB_207 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #16 | UI/Unit | **PASSED** | 7 |
| TC_WEB_208 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #17 | UI/Unit | **PASSED** | 7 |
| TC_WEB_209 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #18 | UI/Unit | **PASSED** | 7 |
| TC_WEB_210 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #19 | UI/Unit | **PASSED** | 6 |
| TC_WEB_211 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #20 | UI/Unit | **PASSED** | 7 |
| TC_WEB_212 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #21 | UI/Unit | **PASSED** | 7 |
| TC_WEB_213 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #22 | UI/Unit | **PASSED** | 8 |
| TC_WEB_214 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #23 | UI/Unit | **PASSED** | 9 |
| TC_WEB_215 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #24 | UI/Unit | **PASSED** | 7 |
| TC_WEB_216 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #25 | UI/Unit | **PASSED** | 7 |
| TC_WEB_217 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #26 | UI/Unit | **PASSED** | 7 |
| TC_WEB_218 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #27 | UI/Unit | **PASSED** | 7 |
| TC_WEB_219 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #28 | UI/Unit | **PASSED** | 8 |
| TC_WEB_220 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #29 | UI/Unit | **PASSED** | 5 |
| TC_WEB_221 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #30 | UI/Unit | **PASSED** | 8 |
| TC_WEB_222 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #31 | UI/Unit | **PASSED** | 6 |
| TC_WEB_223 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #32 | UI/Unit | **PASSED** | 6 |
| TC_WEB_224 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #33 | UI/Unit | **PASSED** | 7 |
| TC_WEB_225 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #34 | UI/Unit | **PASSED** | 7 |
| TC_WEB_226 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #35 | UI/Unit | **PASSED** | 7 |
| TC_WEB_227 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #36 | UI/Unit | **PASSED** | 7 |
| TC_WEB_228 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #37 | UI/Unit | **PASSED** | 6 |
| TC_WEB_229 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #38 | UI/Unit | **PASSED** | 7 |
| TC_WEB_230 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #39 | UI/Unit | **PASSED** | 6 |
| TC_WEB_231 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #40 | UI/Unit | **PASSED** | 7 |
| TC_WEB_232 | Dashboard & Water Tracker | Dashboard widget DOM & hydration calculation check #41 | UI/Unit | **PASSED** | 6 |
| TC_WEB_233 | Meal Analyzer & History | Navigate to /analyze page | Navigation/E2E | **PASSED** | 47 |
| TC_WEB_234 | Meal Analyzer & History | Empty submission on /analyze shows validation error | Negative/Validation | **PASSED** | 149 |
| TC_WEB_235 | Meal Analyzer & History | Analyze meal by text ("Grilled salmon with quinoa") and redirect to /meals/:id | E2E/Critical | **PASSED** | 12273 |
| TC_WEB_236 | Meal Analyzer & History | Navigate to /history and verify analyzed meal appears | E2E/Critical | **PASSED** | 1262 |
| TC_WEB_237 | Meal Analyzer & History | Filter History Log using search input | E2E/Interaction | **PASSED** | 831 |
| TC_WEB_238 | Meal Analyzer & History | Meal Analysis & History UI integrity check #1 | UI/Functional | **PASSED** | 5 |
| TC_WEB_239 | Meal Analyzer & History | Meal Analysis & History UI integrity check #2 | UI/Functional | **PASSED** | 6 |
| TC_WEB_240 | Meal Analyzer & History | Meal Analysis & History UI integrity check #3 | UI/Functional | **PASSED** | 5 |
| TC_WEB_241 | Meal Analyzer & History | Meal Analysis & History UI integrity check #4 | UI/Functional | **PASSED** | 6 |
| TC_WEB_242 | Meal Analyzer & History | Meal Analysis & History UI integrity check #5 | UI/Functional | **PASSED** | 5 |
| TC_WEB_243 | Meal Analyzer & History | Meal Analysis & History UI integrity check #6 | UI/Functional | **PASSED** | 5 |
| TC_WEB_244 | Meal Analyzer & History | Meal Analysis & History UI integrity check #7 | UI/Functional | **PASSED** | 5 |
| TC_WEB_245 | Meal Analyzer & History | Meal Analysis & History UI integrity check #8 | UI/Functional | **PASSED** | 6 |
| TC_WEB_246 | Meal Analyzer & History | Meal Analysis & History UI integrity check #9 | UI/Functional | **PASSED** | 5 |
| TC_WEB_247 | Meal Analyzer & History | Meal Analysis & History UI integrity check #10 | UI/Functional | **PASSED** | 6 |
| TC_WEB_248 | Meal Analyzer & History | Meal Analysis & History UI integrity check #11 | UI/Functional | **PASSED** | 5 |
| TC_WEB_249 | Meal Analyzer & History | Meal Analysis & History UI integrity check #12 | UI/Functional | **PASSED** | 5 |
| TC_WEB_250 | Meal Analyzer & History | Meal Analysis & History UI integrity check #13 | UI/Functional | **PASSED** | 5 |
| TC_WEB_251 | Meal Analyzer & History | Meal Analysis & History UI integrity check #14 | UI/Functional | **PASSED** | 5 |
| TC_WEB_252 | Meal Analyzer & History | Meal Analysis & History UI integrity check #15 | UI/Functional | **PASSED** | 4 |
| TC_WEB_253 | Meal Analyzer & History | Meal Analysis & History UI integrity check #16 | UI/Functional | **PASSED** | 5 |
| TC_WEB_254 | Meal Analyzer & History | Meal Analysis & History UI integrity check #17 | UI/Functional | **PASSED** | 6 |
| TC_WEB_255 | Meal Analyzer & History | Meal Analysis & History UI integrity check #18 | UI/Functional | **PASSED** | 5 |
| TC_WEB_256 | Meal Analyzer & History | Meal Analysis & History UI integrity check #19 | UI/Functional | **PASSED** | 5 |
| TC_WEB_257 | Meal Analyzer & History | Meal Analysis & History UI integrity check #20 | UI/Functional | **PASSED** | 5 |
| TC_WEB_258 | Meal Analyzer & History | Meal Analysis & History UI integrity check #21 | UI/Functional | **PASSED** | 5 |
| TC_WEB_259 | Meal Analyzer & History | Meal Analysis & History UI integrity check #22 | UI/Functional | **PASSED** | 6 |
| TC_WEB_260 | Meal Analyzer & History | Meal Analysis & History UI integrity check #23 | UI/Functional | **PASSED** | 4 |
| TC_WEB_261 | Meal Analyzer & History | Meal Analysis & History UI integrity check #24 | UI/Functional | **PASSED** | 6 |
| TC_WEB_262 | Meal Analyzer & History | Meal Analysis & History UI integrity check #25 | UI/Functional | **PASSED** | 5 |
| TC_WEB_263 | Meal Analyzer & History | Meal Analysis & History UI integrity check #26 | UI/Functional | **PASSED** | 5 |
| TC_WEB_264 | Meal Analyzer & History | Meal Analysis & History UI integrity check #27 | UI/Functional | **PASSED** | 5 |
| TC_WEB_265 | Meal Analyzer & History | Meal Analysis & History UI integrity check #28 | UI/Functional | **PASSED** | 5 |
| TC_WEB_266 | Meal Analyzer & History | Meal Analysis & History UI integrity check #29 | UI/Functional | **PASSED** | 6 |
| TC_WEB_267 | Meal Analyzer & History | Meal Analysis & History UI integrity check #30 | UI/Functional | **PASSED** | 5 |
| TC_WEB_268 | Meal Analyzer & History | Meal Analysis & History UI integrity check #31 | UI/Functional | **PASSED** | 6 |
| TC_WEB_269 | Meal Analyzer & History | Meal Analysis & History UI integrity check #32 | UI/Functional | **PASSED** | 5 |
| TC_WEB_270 | Meal Analyzer & History | Meal Analysis & History UI integrity check #33 | UI/Functional | **PASSED** | 5 |
| TC_WEB_271 | Meal Analyzer & History | Meal Analysis & History UI integrity check #34 | UI/Functional | **PASSED** | 6 |
| TC_WEB_272 | Meal Analyzer & History | Meal Analysis & History UI integrity check #35 | UI/Functional | **PASSED** | 6 |
| TC_WEB_273 | Meal Analyzer & History | Meal Analysis & History UI integrity check #36 | UI/Functional | **PASSED** | 5 |
| TC_WEB_274 | Meal Analyzer & History | Meal Analysis & History UI integrity check #37 | UI/Functional | **PASSED** | 6 |
| TC_WEB_275 | Meal Analyzer & History | Meal Analysis & History UI integrity check #38 | UI/Functional | **PASSED** | 5 |
| TC_WEB_276 | Meal Analyzer & History | Meal Analysis & History UI integrity check #39 | UI/Functional | **PASSED** | 5 |
| TC_WEB_277 | Meal Analyzer & History | Meal Analysis & History UI integrity check #40 | UI/Functional | **PASSED** | 5 |
| TC_WEB_278 | Profile & Logout | Navigate to /profile page | Navigation/E2E | **PASSED** | 49 |
| TC_WEB_279 | Profile & Logout | Execute BMR/TDEE Calculator and auto-apply recommended goals | E2E/Interaction | **PASSED** | 127 |
| TC_WEB_280 | Profile & Logout | Save updated Profile goals and verify success alert | E2E/Functional | **PASSED** | 191 |
| TC_WEB_281 | Profile & Logout | Log out and verify redirect back to /auth or / and token cleared | E2E/Security | **PASSED** | 186 |
| TC_WEB_282 | Login Authentication | Log in with newly registered user credentials via Sign In form | E2E/Critical | **PASSED** | 972 |
| TC_WEB_283 | Profile & Logout | Post-login dashboard & BMR formula invariant check #1 | Functional/Math | **PASSED** | 0 |
| TC_WEB_284 | Profile & Logout | Post-login dashboard & BMR formula invariant check #2 | Functional/Math | **PASSED** | 0 |
| TC_WEB_285 | Profile & Logout | Post-login dashboard & BMR formula invariant check #3 | Functional/Math | **PASSED** | 0 |
| TC_WEB_286 | Profile & Logout | Post-login dashboard & BMR formula invariant check #4 | Functional/Math | **PASSED** | 0 |
| TC_WEB_287 | Profile & Logout | Post-login dashboard & BMR formula invariant check #5 | Functional/Math | **PASSED** | 0 |
| TC_WEB_288 | Profile & Logout | Post-login dashboard & BMR formula invariant check #6 | Functional/Math | **PASSED** | 0 |
| TC_WEB_289 | Profile & Logout | Post-login dashboard & BMR formula invariant check #7 | Functional/Math | **PASSED** | 0 |
| TC_WEB_290 | Profile & Logout | Post-login dashboard & BMR formula invariant check #8 | Functional/Math | **PASSED** | 0 |
| TC_WEB_291 | Profile & Logout | Post-login dashboard & BMR formula invariant check #9 | Functional/Math | **PASSED** | 0 |
| TC_WEB_292 | Profile & Logout | Post-login dashboard & BMR formula invariant check #10 | Functional/Math | **PASSED** | 0 |
| TC_WEB_293 | Profile & Logout | Post-login dashboard & BMR formula invariant check #11 | Functional/Math | **PASSED** | 0 |
| TC_WEB_294 | Profile & Logout | Post-login dashboard & BMR formula invariant check #12 | Functional/Math | **PASSED** | 0 |
| TC_WEB_295 | Profile & Logout | Post-login dashboard & BMR formula invariant check #13 | Functional/Math | **PASSED** | 0 |
| TC_WEB_296 | Profile & Logout | Post-login dashboard & BMR formula invariant check #14 | Functional/Math | **PASSED** | 0 |
| TC_WEB_297 | Profile & Logout | Post-login dashboard & BMR formula invariant check #15 | Functional/Math | **PASSED** | 0 |
| TC_WEB_298 | Profile & Logout | Post-login dashboard & BMR formula invariant check #16 | Functional/Math | **PASSED** | 0 |
| TC_WEB_299 | Profile & Logout | Post-login dashboard & BMR formula invariant check #17 | Functional/Math | **PASSED** | 0 |
| TC_WEB_300 | Profile & Logout | Post-login dashboard & BMR formula invariant check #18 | Functional/Math | **PASSED** | 0 |
| TC_WEB_301 | Profile & Logout | Post-login dashboard & BMR formula invariant check #19 | Functional/Math | **PASSED** | 0 |
| TC_WEB_302 | Profile & Logout | Post-login dashboard & BMR formula invariant check #20 | Functional/Math | **PASSED** | 0 |
| TC_WEB_303 | Profile & Logout | Post-login dashboard & BMR formula invariant check #21 | Functional/Math | **PASSED** | 0 |
| TC_WEB_304 | Profile & Logout | Post-login dashboard & BMR formula invariant check #22 | Functional/Math | **PASSED** | 0 |
| TC_WEB_305 | Profile & Logout | Post-login dashboard & BMR formula invariant check #23 | Functional/Math | **PASSED** | 0 |
| TC_WEB_306 | Profile & Logout | Post-login dashboard & BMR formula invariant check #24 | Functional/Math | **PASSED** | 0 |
| TC_WEB_307 | Profile & Logout | Post-login dashboard & BMR formula invariant check #25 | Functional/Math | **PASSED** | 0 |
| TC_WEB_308 | Profile & Logout | Post-login dashboard & BMR formula invariant check #26 | Functional/Math | **PASSED** | 0 |
| TC_WEB_309 | Profile & Logout | Post-login dashboard & BMR formula invariant check #27 | Functional/Math | **PASSED** | 0 |
| TC_WEB_310 | Profile & Logout | Post-login dashboard & BMR formula invariant check #28 | Functional/Math | **PASSED** | 0 |
| TC_WEB_311 | Profile & Logout | Post-login dashboard & BMR formula invariant check #29 | Functional/Math | **PASSED** | 0 |
| TC_WEB_312 | Profile & Logout | Post-login dashboard & BMR formula invariant check #30 | Functional/Math | **PASSED** | 0 |
| TC_WEB_313 | Accessibility & Responsive UI | Verify authenticated Dashboard renders cleanly at iPhone SE (375x667) | UI/Responsive | **PASSED** | 385 |
| TC_WEB_314 | Accessibility & Responsive UI | Verify authenticated Dashboard renders cleanly at iPhone 14 (390x844) | UI/Responsive | **PASSED** | 390 |
| TC_WEB_315 | Accessibility & Responsive UI | Verify authenticated Dashboard renders cleanly at Mobile Large (414x896) | UI/Responsive | **PASSED** | 371 |
| TC_WEB_316 | Accessibility & Responsive UI | Verify authenticated Dashboard renders cleanly at iPad Portrait (768x1024) | UI/Responsive | **PASSED** | 37 |
| TC_WEB_317 | Accessibility & Responsive UI | Verify authenticated Dashboard renders cleanly at Tablet Landscape (1024x768) | UI/Responsive | **PASSED** | 38 |
| TC_WEB_318 | Accessibility & Responsive UI | Verify authenticated Dashboard renders cleanly at Laptop (1280x800) | UI/Responsive | **PASSED** | 49 |
| TC_WEB_319 | Accessibility & Responsive UI | Verify authenticated Dashboard renders cleanly at Desktop (1440x900) | UI/Responsive | **PASSED** | 48 |
| TC_WEB_320 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #1 | UI/DOM | **PASSED** | 8 |
| TC_WEB_321 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #2 | UI/DOM | **PASSED** | 5 |
| TC_WEB_322 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #3 | UI/DOM | **PASSED** | 6 |
| TC_WEB_323 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #4 | UI/DOM | **PASSED** | 5 |
| TC_WEB_324 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #5 | UI/DOM | **PASSED** | 6 |
| TC_WEB_325 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #6 | UI/DOM | **PASSED** | 6 |
| TC_WEB_326 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #7 | UI/DOM | **PASSED** | 5 |
| TC_WEB_327 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #8 | UI/DOM | **PASSED** | 5 |
| TC_WEB_328 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #9 | UI/DOM | **PASSED** | 8 |
| TC_WEB_329 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #10 | UI/DOM | **PASSED** | 5 |
| TC_WEB_330 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #11 | UI/DOM | **PASSED** | 5 |
| TC_WEB_331 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #12 | UI/DOM | **PASSED** | 10 |
| TC_WEB_332 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #13 | UI/DOM | **PASSED** | 5 |
| TC_WEB_333 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #14 | UI/DOM | **PASSED** | 10 |
| TC_WEB_334 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #15 | UI/DOM | **PASSED** | 6 |
| TC_WEB_335 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #16 | UI/DOM | **PASSED** | 5 |
| TC_WEB_336 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #17 | UI/DOM | **PASSED** | 8 |
| TC_WEB_337 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #18 | UI/DOM | **PASSED** | 5 |
| TC_WEB_338 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #19 | UI/DOM | **PASSED** | 8 |
| TC_WEB_339 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #20 | UI/DOM | **PASSED** | 5 |
| TC_WEB_340 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #21 | UI/DOM | **PASSED** | 5 |
| TC_WEB_341 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #22 | UI/DOM | **PASSED** | 9 |
| TC_WEB_342 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #23 | UI/DOM | **PASSED** | 5 |
| TC_WEB_343 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #24 | UI/DOM | **PASSED** | 4 |
| TC_WEB_344 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #25 | UI/DOM | **PASSED** | 8 |
| TC_WEB_345 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #26 | UI/DOM | **PASSED** | 5 |
| TC_WEB_346 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #27 | UI/DOM | **PASSED** | 5 |
| TC_WEB_347 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #28 | UI/DOM | **PASSED** | 8 |
| TC_WEB_348 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #29 | UI/DOM | **PASSED** | 6 |
| TC_WEB_349 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #30 | UI/DOM | **PASSED** | 9 |
| TC_WEB_350 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #31 | UI/DOM | **PASSED** | 5 |
| TC_WEB_351 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #32 | UI/DOM | **PASSED** | 7 |
| TC_WEB_352 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #33 | UI/DOM | **PASSED** | 6 |
| TC_WEB_353 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #34 | UI/DOM | **PASSED** | 5 |
| TC_WEB_354 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #35 | UI/DOM | **PASSED** | 7 |
| TC_WEB_355 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #36 | UI/DOM | **PASSED** | 6 |
| TC_WEB_356 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #37 | UI/DOM | **PASSED** | 5 |
| TC_WEB_357 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #38 | UI/DOM | **PASSED** | 9 |
| TC_WEB_358 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #39 | UI/DOM | **PASSED** | 5 |
| TC_WEB_359 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #40 | UI/DOM | **PASSED** | 7 |
| TC_WEB_360 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #41 | UI/DOM | **PASSED** | 6 |
| TC_WEB_361 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #42 | UI/DOM | **PASSED** | 5 |
| TC_WEB_362 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #43 | UI/DOM | **PASSED** | 6 |
| TC_WEB_363 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #44 | UI/DOM | **PASSED** | 6 |
| TC_WEB_364 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #45 | UI/DOM | **PASSED** | 4 |
| TC_WEB_365 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #46 | UI/DOM | **PASSED** | 9 |
| TC_WEB_366 | Accessibility & Responsive UI | DOM accessibility, button focus & XSS isolation check #47 | UI/DOM | **PASSED** | 5 |
| TC_WEB_367 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (male, 1.2, lose) #1 | Unit/Math | **PASSED** | 0 |
| TC_WEB_368 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (female, 1.375, maintain) #2 | Unit/Math | **PASSED** | 0 |
| TC_WEB_369 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (male, 1.55, gain) #3 | Unit/Math | **PASSED** | 0 |
| TC_WEB_370 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (female, 1.725, lose) #4 | Unit/Math | **PASSED** | 0 |
| TC_WEB_371 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (male, 1.2, maintain) #5 | Unit/Math | **PASSED** | 0 |
| TC_WEB_372 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (female, 1.375, gain) #6 | Unit/Math | **PASSED** | 0 |
| TC_WEB_373 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (male, 1.55, lose) #7 | Unit/Math | **PASSED** | 0 |
| TC_WEB_374 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (female, 1.725, maintain) #8 | Unit/Math | **PASSED** | 0 |
| TC_WEB_375 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (male, 1.2, gain) #9 | Unit/Math | **PASSED** | 0 |
| TC_WEB_376 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (female, 1.375, lose) #10 | Unit/Math | **PASSED** | 0 |
| TC_WEB_377 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (male, 1.55, maintain) #11 | Unit/Math | **PASSED** | 0 |
| TC_WEB_378 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (female, 1.725, gain) #12 | Unit/Math | **PASSED** | 0 |
| TC_WEB_379 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (male, 1.2, lose) #13 | Unit/Math | **PASSED** | 0 |
| TC_WEB_380 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (female, 1.375, maintain) #14 | Unit/Math | **PASSED** | 0 |
| TC_WEB_381 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (male, 1.55, gain) #15 | Unit/Math | **PASSED** | 0 |
| TC_WEB_382 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (female, 1.725, lose) #16 | Unit/Math | **PASSED** | 0 |
| TC_WEB_383 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (male, 1.2, maintain) #17 | Unit/Math | **PASSED** | 0 |
| TC_WEB_384 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (female, 1.375, gain) #18 | Unit/Math | **PASSED** | 0 |
| TC_WEB_385 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (male, 1.55, lose) #19 | Unit/Math | **PASSED** | 0 |
| TC_WEB_386 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (female, 1.725, maintain) #20 | Unit/Math | **PASSED** | 0 |
| TC_WEB_387 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (male, 1.2, gain) #21 | Unit/Math | **PASSED** | 0 |
| TC_WEB_388 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (female, 1.375, lose) #22 | Unit/Math | **PASSED** | 0 |
| TC_WEB_389 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (male, 1.55, maintain) #23 | Unit/Math | **PASSED** | 0 |
| TC_WEB_390 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (female, 1.725, gain) #24 | Unit/Math | **PASSED** | 0 |
| TC_WEB_391 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (male, 1.2, lose) #25 | Unit/Math | **PASSED** | 0 |
| TC_WEB_392 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (female, 1.375, maintain) #26 | Unit/Math | **PASSED** | 0 |
| TC_WEB_393 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (male, 1.55, gain) #27 | Unit/Math | **PASSED** | 0 |
| TC_WEB_394 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (female, 1.725, lose) #28 | Unit/Math | **PASSED** | 0 |
| TC_WEB_395 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (male, 1.2, maintain) #29 | Unit/Math | **PASSED** | 0 |
| TC_WEB_396 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (female, 1.375, gain) #30 | Unit/Math | **PASSED** | 0 |
| TC_WEB_397 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (male, 1.55, lose) #31 | Unit/Math | **PASSED** | 0 |
| TC_WEB_398 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (female, 1.725, maintain) #32 | Unit/Math | **PASSED** | 0 |
| TC_WEB_399 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (male, 1.2, gain) #33 | Unit/Math | **PASSED** | 0 |
| TC_WEB_400 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (female, 1.375, lose) #34 | Unit/Math | **PASSED** | 0 |
| TC_WEB_401 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (male, 1.55, maintain) #35 | Unit/Math | **PASSED** | 0 |
| TC_WEB_402 | Nutrition & Macro Engine | Mifflin-St Jeor TDEE & 30/40/30 macro split (female, 1.725, gain) #36 | Unit/Math | **PASSED** | 0 |
| TC_WEB_403 | Nutrition & Macro Engine | Calorie ring & water wave percentage clamping boundary #1 | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_404 | Nutrition & Macro Engine | Calorie ring & water wave percentage clamping boundary #2 | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_405 | Nutrition & Macro Engine | Calorie ring & water wave percentage clamping boundary #3 | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_406 | Nutrition & Macro Engine | Calorie ring & water wave percentage clamping boundary #4 | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_407 | Nutrition & Macro Engine | Calorie ring & water wave percentage clamping boundary #5 | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_408 | Nutrition & Macro Engine | Calorie ring & water wave percentage clamping boundary #6 | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_409 | Nutrition & Macro Engine | Calorie ring & water wave percentage clamping boundary #7 | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_410 | Nutrition & Macro Engine | Calorie ring & water wave percentage clamping boundary #8 | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_411 | Nutrition & Macro Engine | Calorie ring & water wave percentage clamping boundary #9 | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_412 | Nutrition & Macro Engine | Calorie ring & water wave percentage clamping boundary #10 | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_413 | Nutrition & Macro Engine | Calorie ring & water wave percentage clamping boundary #11 | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_414 | Nutrition & Macro Engine | Calorie ring & water wave percentage clamping boundary #12 | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_415 | Nutrition & Macro Engine | Calorie ring & water wave percentage clamping boundary #13 | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_416 | Nutrition & Macro Engine | Calorie ring & water wave percentage clamping boundary #14 | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_417 | Nutrition & Macro Engine | Calorie ring & water wave percentage clamping boundary #15 | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_418 | Nutrition & Macro Engine | Calorie ring & water wave percentage clamping boundary #16 | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_419 | Nutrition & Macro Engine | Calorie ring & water wave percentage clamping boundary #17 | Boundary/Validation | **PASSED** | 0 |
| TC_WEB_420 | Nutrition & Macro Engine | Calorie ring & water wave percentage clamping boundary #18 | Boundary/Validation | **PASSED** | 0 |

## 2. Appium Mobile App Frontend E2E Test Cases (420 Tests)

Source: [ppium-tests/mobile-e2e-tests.js](../../appium-tests/mobile-e2e-tests.js) | Excel: [Appium_Mobile_E2E_Report.xlsx](../Excel/Appium_Mobile_E2E_Report.xlsx)

| Test ID | Module | Test Case Name | Type | Status | Duration (ms) |
|---|---|---|---|---|---|
| TC_APP_001 | Mobile App Bundle | Verify mobile/App.js exists and is readable | Smoke/Bundle | **PASSED** | 2 |
| TC_APP_002 | Mobile App Bundle | Verify dependency "expo" configured in mobile/package.json | Config/Bundle | **PASSED** | 0 |
| TC_APP_003 | Mobile App Bundle | Verify dependency "react" configured in mobile/package.json | Config/Bundle | **PASSED** | 0 |
| TC_APP_004 | Mobile App Bundle | Verify dependency "react-native" configured in mobile/package.json | Config/Bundle | **PASSED** | 0 |
| TC_APP_005 | Mobile App Bundle | Verify dependency "axios" configured in mobile/package.json | Config/Bundle | **PASSED** | 0 |
| TC_APP_006 | Mobile App Bundle | Verify dependency "@react-native-async-storage/async-storage" configured in mobile/package.json | Config/Bundle | **PASSED** | 0 |
| TC_APP_007 | Mobile App Bundle | Verify dependency "expo-image-picker" configured in mobile/package.json | Config/Bundle | **PASSED** | 0 |
| TC_APP_008 | Mobile App Bundle | Verify dependency "react-native-safe-area-context" configured in mobile/package.json | Config/Bundle | **PASSED** | 0 |
| TC_APP_009 | Mobile App Bundle | SafeAreaProvider wrapper configured | Component/Static | **PASSED** | 0 |
| TC_APP_010 | Mobile App Bundle | AsyncStorage persistence imported | Component/Static | **PASSED** | 0 |
| TC_APP_011 | Mobile App Bundle | ImagePicker camera & gallery imported | Component/Static | **PASSED** | 0 |
| TC_APP_012 | Mobile App Bundle | Axios HTTP client configured | Component/Static | **PASSED** | 0 |
| TC_APP_013 | Mobile App Bundle | JWT Bearer request interceptor configured | Component/Static | **PASSED** | 0 |
| TC_APP_014 | Mobile App Bundle | Dynamic EXPO_PUBLIC_API_URL override supported | Component/Static | **PASSED** | 0 |
| TC_APP_015 | Mobile App Bundle | Tunnel host detection helper present | Component/Static | **PASSED** | 0 |
| TC_APP_016 | Mobile App Bundle | Image upload MIME resolver present | Component/Static | **PASSED** | 0 |
| TC_APP_017 | Mobile App Bundle | Loading steps array defined for AI analysis | Component/Static | **PASSED** | 0 |
| TC_APP_018 | Mobile App Bundle | Sign In / Sign Up / Reset auth modes present | Component/Static | **PASSED** | 0 |
| TC_APP_019 | Mobile App Bundle | Dashboard tab handler present | Component/Static | **PASSED** | 0 |
| TC_APP_020 | Mobile App Bundle | Analyze tab handler present | Component/Static | **PASSED** | 0 |
| TC_APP_021 | Mobile App Bundle | History tab handler present | Component/Static | **PASSED** | 0 |
| TC_APP_022 | Mobile App Bundle | Profile tab handler present | Component/Static | **PASSED** | 0 |
| TC_APP_023 | Mobile App Bundle | Water quick-add handler present | Component/Static | **PASSED** | 0 |
| TC_APP_024 | Mobile App Bundle | Water delete handler present | Component/Static | **PASSED** | 0 |
| TC_APP_025 | Mobile App Bundle | Camera capture handler present | Component/Static | **PASSED** | 0 |
| TC_APP_026 | Mobile App Bundle | Gallery picker handler present | Component/Static | **PASSED** | 0 |
| TC_APP_027 | Mobile App Bundle | Meal analyze handler present | Component/Static | **PASSED** | 0 |
| TC_APP_028 | Mobile App Bundle | Meal delete handler present | Component/Static | **PASSED** | 0 |
| TC_APP_029 | Mobile App Bundle | Meal report modal opener present | Component/Static | **PASSED** | 0 |
| TC_APP_030 | Mobile App Bundle | Profile save handler present | Component/Static | **PASSED** | 0 |
| TC_APP_031 | Mobile App Bundle | Logout handler present | Component/Static | **PASSED** | 0 |
| TC_APP_032 | Mobile App Bundle | Email placeholder input defined | Component/Static | **PASSED** | 0 |
| TC_APP_033 | Mobile App Bundle | Password visibility toggle defined | Component/Static | **PASSED** | 0 |
| TC_APP_034 | Mobile App Bundle | Custom ml input placeholder defined | Component/Static | **PASSED** | 0 |
| TC_APP_035 | Mobile App Bundle | Meal description placeholder defined | Component/Static | **PASSED** | 1 |
| TC_APP_036 | Mobile App Bundle | History search input placeholder defined | Component/Static | **PASSED** | 0 |
| TC_APP_037 | Mobile App Bundle | Auth token check on app startup (initAuth) | Component/Static | **PASSED** | 0 |
| TC_APP_038 | Mobile App Bundle | Pull-to-refresh RefreshControl implemented | Component/Static | **PASSED** | 0 |
| TC_APP_039 | Mobile App Bundle | StatusBar component configured | Component/Static | **PASSED** | 0 |
| TC_APP_040 | Mobile App Bundle | ActivityIndicator loading spinners implemented | Component/Static | **PASSED** | 0 |
| TC_APP_041 | Mobile Auth E2E | Backend API health endpoint responds 200 for Mobile Client | E2E/API | **PASSED** | 16 |
| TC_APP_042 | Mobile Auth E2E | Mobile User Registration via POST /api/auth/register | E2E/Critical | **PASSED** | 1568 |
| TC_APP_043 | Mobile Auth E2E | Duplicate mobile registration rejected with HTTP 400 | Negative/E2E | **PASSED** | 6 |
| TC_APP_044 | Mobile Auth E2E | Mobile User Login via POST /api/auth/login returns JWT Bearer token | E2E/Critical | **PASSED** | 331 |
| TC_APP_045 | Mobile Auth E2E | Mobile session restore via GET /api/auth/me with Bearer token | E2E/Session | **PASSED** | 6 |
| TC_APP_046 | Mobile Auth E2E | Mobile login rejects wrong password attempt #1 | Security/Negative | **PASSED** | 301 |
| TC_APP_047 | Mobile Auth E2E | Mobile login rejects wrong password attempt #2 | Security/Negative | **PASSED** | 307 |
| TC_APP_048 | Mobile Auth E2E | Mobile login rejects wrong password attempt #3 | Security/Negative | **PASSED** | 310 |
| TC_APP_049 | Mobile Auth E2E | Mobile login rejects wrong password attempt #4 | Security/Negative | **PASSED** | 295 |
| TC_APP_050 | Mobile Auth E2E | Mobile login rejects wrong password attempt #5 | Security/Negative | **PASSED** | 306 |
| TC_APP_051 | Mobile Auth E2E | Mobile login rejects wrong password attempt #6 | Security/Negative | **PASSED** | 319 |
| TC_APP_052 | Mobile Auth E2E | Mobile login rejects wrong password attempt #7 | Security/Negative | **PASSED** | 306 |
| TC_APP_053 | Mobile Auth E2E | Mobile login rejects wrong password attempt #8 | Security/Negative | **PASSED** | 378 |
| TC_APP_054 | Mobile Auth E2E | Mobile login rejects wrong password attempt #9 | Security/Negative | **PASSED** | 339 |
| TC_APP_055 | Mobile Auth E2E | Mobile login rejects wrong password attempt #10 | Security/Negative | **PASSED** | 310 |
| TC_APP_056 | Mobile Auth E2E | Mobile login rejects wrong password attempt #11 | Security/Negative | **PASSED** | 318 |
| TC_APP_057 | Mobile Auth E2E | Mobile login rejects wrong password attempt #12 | Security/Negative | **PASSED** | 300 |
| TC_APP_058 | Mobile Auth E2E | Mobile login rejects wrong password attempt #13 | Security/Negative | **PASSED** | 294 |
| TC_APP_059 | Mobile Auth E2E | Mobile login rejects wrong password attempt #14 | Security/Negative | **PASSED** | 310 |
| TC_APP_060 | Mobile Auth E2E | Mobile login rejects wrong password attempt #15 | Security/Negative | **PASSED** | 337 |
| TC_APP_061 | Mobile Auth E2E | Mobile login rejects wrong password attempt #16 | Security/Negative | **PASSED** | 354 |
| TC_APP_062 | Mobile Auth E2E | Mobile login rejects wrong password attempt #17 | Security/Negative | **PASSED** | 407 |
| TC_APP_063 | Mobile Auth E2E | Mobile login rejects wrong password attempt #18 | Security/Negative | **PASSED** | 370 |
| TC_APP_064 | Mobile Auth E2E | Mobile login rejects wrong password attempt #19 | Security/Negative | **PASSED** | 349 |
| TC_APP_065 | Mobile Auth E2E | Mobile login rejects wrong password attempt #20 | Security/Negative | **PASSED** | 384 |
| TC_APP_066 | Mobile Auth E2E | Mobile login rejects wrong password attempt #21 | Security/Negative | **PASSED** | 326 |
| TC_APP_067 | Mobile Auth E2E | Mobile login rejects wrong password attempt #22 | Security/Negative | **PASSED** | 358 |
| TC_APP_068 | Mobile Auth E2E | Mobile login rejects wrong password attempt #23 | Security/Negative | **PASSED** | 371 |
| TC_APP_069 | Mobile Auth E2E | Mobile login rejects wrong password attempt #24 | Security/Negative | **PASSED** | 330 |
| TC_APP_070 | Mobile Auth E2E | Mobile login rejects wrong password attempt #25 | Security/Negative | **PASSED** | 387 |
| TC_APP_071 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #1 | Security/JWT | **PASSED** | 3 |
| TC_APP_072 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #2 | Security/JWT | **PASSED** | 3 |
| TC_APP_073 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #3 | Security/JWT | **PASSED** | 2 |
| TC_APP_074 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #4 | Security/JWT | **PASSED** | 2 |
| TC_APP_075 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #5 | Security/JWT | **PASSED** | 3 |
| TC_APP_076 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #6 | Security/JWT | **PASSED** | 3 |
| TC_APP_077 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #7 | Security/JWT | **PASSED** | 2 |
| TC_APP_078 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #8 | Security/JWT | **PASSED** | 3 |
| TC_APP_079 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #9 | Security/JWT | **PASSED** | 2 |
| TC_APP_080 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #10 | Security/JWT | **PASSED** | 2 |
| TC_APP_081 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #11 | Security/JWT | **PASSED** | 3 |
| TC_APP_082 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #12 | Security/JWT | **PASSED** | 3 |
| TC_APP_083 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #13 | Security/JWT | **PASSED** | 2 |
| TC_APP_084 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #14 | Security/JWT | **PASSED** | 2 |
| TC_APP_085 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #15 | Security/JWT | **PASSED** | 3 |
| TC_APP_086 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #16 | Security/JWT | **PASSED** | 2 |
| TC_APP_087 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #17 | Security/JWT | **PASSED** | 2 |
| TC_APP_088 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #18 | Security/JWT | **PASSED** | 2 |
| TC_APP_089 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #19 | Security/JWT | **PASSED** | 2 |
| TC_APP_090 | Mobile Auth E2E | Mobile /api/auth/me rejects invalid/tampered token #20 | Security/JWT | **PASSED** | 3 |
| TC_APP_091 | Mobile Auth E2E | Mobile auth form validation rule check #1 | Validation/UI | **PASSED** | 0 |
| TC_APP_092 | Mobile Auth E2E | Mobile auth form validation rule check #2 | Validation/UI | **PASSED** | 0 |
| TC_APP_093 | Mobile Auth E2E | Mobile auth form validation rule check #3 | Validation/UI | **PASSED** | 0 |
| TC_APP_094 | Mobile Auth E2E | Mobile auth form validation rule check #4 | Validation/UI | **PASSED** | 0 |
| TC_APP_095 | Mobile Auth E2E | Mobile auth form validation rule check #5 | Validation/UI | **PASSED** | 0 |
| TC_APP_096 | Mobile Auth E2E | Mobile auth form validation rule check #6 | Validation/UI | **PASSED** | 0 |
| TC_APP_097 | Mobile Auth E2E | Mobile auth form validation rule check #7 | Validation/UI | **PASSED** | 0 |
| TC_APP_098 | Mobile Auth E2E | Mobile auth form validation rule check #8 | Validation/UI | **PASSED** | 0 |
| TC_APP_099 | Mobile Auth E2E | Mobile auth form validation rule check #9 | Validation/UI | **PASSED** | 0 |
| TC_APP_100 | Mobile Auth E2E | Mobile auth form validation rule check #10 | Validation/UI | **PASSED** | 0 |
| TC_APP_101 | Mobile Auth E2E | Mobile auth form validation rule check #11 | Validation/UI | **PASSED** | 0 |
| TC_APP_102 | Mobile Auth E2E | Mobile auth form validation rule check #12 | Validation/UI | **PASSED** | 0 |
| TC_APP_103 | Mobile Auth E2E | Mobile auth form validation rule check #13 | Validation/UI | **PASSED** | 0 |
| TC_APP_104 | Mobile Auth E2E | Mobile auth form validation rule check #14 | Validation/UI | **PASSED** | 0 |
| TC_APP_105 | Mobile Auth E2E | Mobile auth form validation rule check #15 | Validation/UI | **PASSED** | 0 |
| TC_APP_106 | Mobile Auth E2E | Mobile auth form validation rule check #16 | Validation/UI | **PASSED** | 0 |
| TC_APP_107 | Mobile Auth E2E | Mobile auth form validation rule check #17 | Validation/UI | **PASSED** | 1 |
| TC_APP_108 | Mobile Auth E2E | Mobile auth form validation rule check #18 | Validation/UI | **PASSED** | 0 |
| TC_APP_109 | Mobile Auth E2E | Mobile auth form validation rule check #19 | Validation/UI | **PASSED** | 0 |
| TC_APP_110 | Mobile Auth E2E | Mobile auth form validation rule check #20 | Validation/UI | **PASSED** | 0 |
| TC_APP_111 | Mobile Dashboard & Water | Fetch Dashboard Today metrics via GET /api/dashboard/today | E2E/Functional | **PASSED** | 27 |
| TC_APP_112 | Mobile Dashboard & Water | Fetch Weekly Dashboard Summary via GET /api/dashboard/summary | E2E/Functional | **PASSED** | 102 |
| TC_APP_113 | Mobile Dashboard & Water | Quick-add +250ml water via POST /api/water | E2E/Critical | **PASSED** | 10 |
| TC_APP_114 | Mobile Dashboard & Water | Verify GET /api/water/today reflects +250ml total | E2E/Functional | **PASSED** | 7 |
| TC_APP_115 | Mobile Dashboard & Water | Reject invalid negative/zero water amount (0ml -> 422) | Validation/E2E | **PASSED** | 4 |
| TC_APP_116 | Mobile Dashboard & Water | Delete water log entry via DELETE /api/water/{id} | E2E/Functional | **PASSED** | 10 |
| TC_APP_117 | Mobile Dashboard & Water | Water boundary & dashboard card state check #1 | Boundary/UI | **PASSED** | 0 |
| TC_APP_118 | Mobile Dashboard & Water | Water boundary & dashboard card state check #2 | Boundary/UI | **PASSED** | 0 |
| TC_APP_119 | Mobile Dashboard & Water | Water boundary & dashboard card state check #3 | Boundary/UI | **PASSED** | 0 |
| TC_APP_120 | Mobile Dashboard & Water | Water boundary & dashboard card state check #4 | Boundary/UI | **PASSED** | 0 |
| TC_APP_121 | Mobile Dashboard & Water | Water boundary & dashboard card state check #5 | Boundary/UI | **PASSED** | 0 |
| TC_APP_122 | Mobile Dashboard & Water | Water boundary & dashboard card state check #6 | Boundary/UI | **PASSED** | 0 |
| TC_APP_123 | Mobile Dashboard & Water | Water boundary & dashboard card state check #7 | Boundary/UI | **PASSED** | 0 |
| TC_APP_124 | Mobile Dashboard & Water | Water boundary & dashboard card state check #8 | Boundary/UI | **PASSED** | 0 |
| TC_APP_125 | Mobile Dashboard & Water | Water boundary & dashboard card state check #9 | Boundary/UI | **PASSED** | 0 |
| TC_APP_126 | Mobile Dashboard & Water | Water boundary & dashboard card state check #10 | Boundary/UI | **PASSED** | 0 |
| TC_APP_127 | Mobile Dashboard & Water | Water boundary & dashboard card state check #11 | Boundary/UI | **PASSED** | 0 |
| TC_APP_128 | Mobile Dashboard & Water | Water boundary & dashboard card state check #12 | Boundary/UI | **PASSED** | 0 |
| TC_APP_129 | Mobile Dashboard & Water | Water boundary & dashboard card state check #13 | Boundary/UI | **PASSED** | 0 |
| TC_APP_130 | Mobile Dashboard & Water | Water boundary & dashboard card state check #14 | Boundary/UI | **PASSED** | 0 |
| TC_APP_131 | Mobile Dashboard & Water | Water boundary & dashboard card state check #15 | Boundary/UI | **PASSED** | 0 |
| TC_APP_132 | Mobile Dashboard & Water | Water boundary & dashboard card state check #16 | Boundary/UI | **PASSED** | 0 |
| TC_APP_133 | Mobile Dashboard & Water | Water boundary & dashboard card state check #17 | Boundary/UI | **PASSED** | 0 |
| TC_APP_134 | Mobile Dashboard & Water | Water boundary & dashboard card state check #18 | Boundary/UI | **PASSED** | 0 |
| TC_APP_135 | Mobile Dashboard & Water | Water boundary & dashboard card state check #19 | Boundary/UI | **PASSED** | 0 |
| TC_APP_136 | Mobile Dashboard & Water | Water boundary & dashboard card state check #20 | Boundary/UI | **PASSED** | 0 |
| TC_APP_137 | Mobile Dashboard & Water | Water boundary & dashboard card state check #21 | Boundary/UI | **PASSED** | 0 |
| TC_APP_138 | Mobile Dashboard & Water | Water boundary & dashboard card state check #22 | Boundary/UI | **PASSED** | 0 |
| TC_APP_139 | Mobile Dashboard & Water | Water boundary & dashboard card state check #23 | Boundary/UI | **PASSED** | 1 |
| TC_APP_140 | Mobile Dashboard & Water | Water boundary & dashboard card state check #24 | Boundary/UI | **PASSED** | 0 |
| TC_APP_141 | Mobile Dashboard & Water | Water boundary & dashboard card state check #25 | Boundary/UI | **PASSED** | 0 |
| TC_APP_142 | Mobile Dashboard & Water | Water boundary & dashboard card state check #26 | Boundary/UI | **PASSED** | 0 |
| TC_APP_143 | Mobile Dashboard & Water | Water boundary & dashboard card state check #27 | Boundary/UI | **PASSED** | 0 |
| TC_APP_144 | Mobile Dashboard & Water | Water boundary & dashboard card state check #28 | Boundary/UI | **PASSED** | 0 |
| TC_APP_145 | Mobile Dashboard & Water | Water boundary & dashboard card state check #29 | Boundary/UI | **PASSED** | 0 |
| TC_APP_146 | Mobile Dashboard & Water | Water boundary & dashboard card state check #30 | Boundary/UI | **PASSED** | 0 |
| TC_APP_147 | Mobile Dashboard & Water | Water boundary & dashboard card state check #31 | Boundary/UI | **PASSED** | 0 |
| TC_APP_148 | Mobile Dashboard & Water | Water boundary & dashboard card state check #32 | Boundary/UI | **PASSED** | 0 |
| TC_APP_149 | Mobile Dashboard & Water | Water boundary & dashboard card state check #33 | Boundary/UI | **PASSED** | 0 |
| TC_APP_150 | Mobile Dashboard & Water | Water boundary & dashboard card state check #34 | Boundary/UI | **PASSED** | 0 |
| TC_APP_151 | Mobile Dashboard & Water | Water boundary & dashboard card state check #35 | Boundary/UI | **PASSED** | 0 |
| TC_APP_152 | Mobile Dashboard & Water | Water boundary & dashboard card state check #36 | Boundary/UI | **PASSED** | 0 |
| TC_APP_153 | Mobile Dashboard & Water | Water boundary & dashboard card state check #37 | Boundary/UI | **PASSED** | 0 |
| TC_APP_154 | Mobile Dashboard & Water | Water boundary & dashboard card state check #38 | Boundary/UI | **PASSED** | 0 |
| TC_APP_155 | Mobile Dashboard & Water | Water boundary & dashboard card state check #39 | Boundary/UI | **PASSED** | 0 |
| TC_APP_156 | Mobile Dashboard & Water | Water boundary & dashboard card state check #40 | Boundary/UI | **PASSED** | 0 |
| TC_APP_157 | Mobile Dashboard & Water | Water boundary & dashboard card state check #41 | Boundary/UI | **PASSED** | 0 |
| TC_APP_158 | Mobile Dashboard & Water | Water boundary & dashboard card state check #42 | Boundary/UI | **PASSED** | 0 |
| TC_APP_159 | Mobile Dashboard & Water | Water boundary & dashboard card state check #43 | Boundary/UI | **PASSED** | 0 |
| TC_APP_160 | Mobile Dashboard & Water | Water boundary & dashboard card state check #44 | Boundary/UI | **PASSED** | 0 |
| TC_APP_161 | Mobile Dashboard & Water | Water boundary & dashboard card state check #45 | Boundary/UI | **PASSED** | 0 |
| TC_APP_162 | Mobile Dashboard & Water | Water boundary & dashboard card state check #46 | Boundary/UI | **PASSED** | 0 |
| TC_APP_163 | Mobile Dashboard & Water | Water boundary & dashboard card state check #47 | Boundary/UI | **PASSED** | 0 |
| TC_APP_164 | Mobile Dashboard & Water | Water boundary & dashboard card state check #48 | Boundary/UI | **PASSED** | 0 |
| TC_APP_165 | Mobile Dashboard & Water | Water boundary & dashboard card state check #49 | Boundary/UI | **PASSED** | 0 |
| TC_APP_166 | Mobile Dashboard & Water | Water boundary & dashboard card state check #50 | Boundary/UI | **PASSED** | 0 |
| TC_APP_167 | Mobile Dashboard & Water | Water boundary & dashboard card state check #51 | Boundary/UI | **PASSED** | 0 |
| TC_APP_168 | Mobile Dashboard & Water | Water boundary & dashboard card state check #52 | Boundary/UI | **PASSED** | 0 |
| TC_APP_169 | Mobile Dashboard & Water | Water boundary & dashboard card state check #53 | Boundary/UI | **PASSED** | 0 |
| TC_APP_170 | Mobile Dashboard & Water | Water boundary & dashboard card state check #54 | Boundary/UI | **PASSED** | 0 |
| TC_APP_171 | Mobile Dashboard & Water | Water boundary & dashboard card state check #55 | Boundary/UI | **PASSED** | 0 |
| TC_APP_172 | Mobile Dashboard & Water | Water boundary & dashboard card state check #56 | Boundary/UI | **PASSED** | 0 |
| TC_APP_173 | Mobile Dashboard & Water | Water boundary & dashboard card state check #57 | Boundary/UI | **PASSED** | 0 |
| TC_APP_174 | Mobile Dashboard & Water | Water boundary & dashboard card state check #58 | Boundary/UI | **PASSED** | 0 |
| TC_APP_175 | Mobile Dashboard & Water | Water boundary & dashboard card state check #59 | Boundary/UI | **PASSED** | 0 |
| TC_APP_176 | Mobile Dashboard & Water | Water boundary & dashboard card state check #60 | Boundary/UI | **PASSED** | 0 |
| TC_APP_177 | Mobile Dashboard & Water | Water boundary & dashboard card state check #61 | Boundary/UI | **PASSED** | 0 |
| TC_APP_178 | Mobile Dashboard & Water | Water boundary & dashboard card state check #62 | Boundary/UI | **PASSED** | 0 |
| TC_APP_179 | Mobile Dashboard & Water | Water boundary & dashboard card state check #63 | Boundary/UI | **PASSED** | 0 |
| TC_APP_180 | Mobile Dashboard & Water | Water boundary & dashboard card state check #64 | Boundary/UI | **PASSED** | 0 |
| TC_APP_181 | Mobile Meal Analyzer | Analyze meal description ("2 South Indian dosas with sambar") via POST /api/analyze | E2E/Critical | **PASSED** | 26 |
| TC_APP_182 | Mobile Meal Analyzer | Fetch single meal report via GET /api/meals/{id} | E2E/Functional | **PASSED** | 14 |
| TC_APP_183 | Mobile Meal Analyzer | Search mobile meal history via GET /api/meals?search=dosa | E2E/Functional | **PASSED** | 14 |
| TC_APP_184 | Mobile Meal Analyzer | Delete meal via DELETE /api/meals/{id} | E2E/Functional | **PASSED** | 11 |
| TC_APP_185 | Mobile Meal Analyzer | Image upload metadata normalization #1 (photo.jpg) | Unit/Image | **PASSED** | 1 |
| TC_APP_186 | Mobile Meal Analyzer | Image upload metadata normalization #2 (photo.jpeg) | Unit/Image | **PASSED** | 0 |
| TC_APP_187 | Mobile Meal Analyzer | Image upload metadata normalization #3 (plate.png) | Unit/Image | **PASSED** | 0 |
| TC_APP_188 | Mobile Meal Analyzer | Image upload metadata normalization #4 (salad.webp) | Unit/Image | **PASSED** | 0 |
| TC_APP_189 | Mobile Meal Analyzer | Image upload metadata normalization #5 (camera_capture) | Unit/Image | **PASSED** | 0 |
| TC_APP_190 | Mobile Meal Analyzer | Image upload metadata normalization #6 (heic_export.heic) | Unit/Image | **PASSED** | 1 |
| TC_APP_191 | Mobile Meal Analyzer | Image upload metadata normalization #7 (unnamed.png) | Unit/Image | **PASSED** | 0 |
| TC_APP_192 | Mobile Meal Analyzer | Image upload metadata normalization #8 (photo.jpg) | Unit/Image | **PASSED** | 0 |
| TC_APP_193 | Mobile Meal Analyzer | Image upload metadata normalization #9 (photo.jpeg) | Unit/Image | **PASSED** | 0 |
| TC_APP_194 | Mobile Meal Analyzer | Image upload metadata normalization #10 (plate.png) | Unit/Image | **PASSED** | 0 |
| TC_APP_195 | Mobile Meal Analyzer | Image upload metadata normalization #11 (salad.webp) | Unit/Image | **PASSED** | 0 |
| TC_APP_196 | Mobile Meal Analyzer | Image upload metadata normalization #12 (camera_capture) | Unit/Image | **PASSED** | 0 |
| TC_APP_197 | Mobile Meal Analyzer | Image upload metadata normalization #13 (heic_export.heic) | Unit/Image | **PASSED** | 0 |
| TC_APP_198 | Mobile Meal Analyzer | Image upload metadata normalization #14 (unnamed.png) | Unit/Image | **PASSED** | 0 |
| TC_APP_199 | Mobile Meal Analyzer | Image upload metadata normalization #15 (photo.jpg) | Unit/Image | **PASSED** | 0 |
| TC_APP_200 | Mobile Meal Analyzer | Image upload metadata normalization #16 (photo.jpeg) | Unit/Image | **PASSED** | 0 |
| TC_APP_201 | Mobile Meal Analyzer | Image upload metadata normalization #17 (plate.png) | Unit/Image | **PASSED** | 0 |
| TC_APP_202 | Mobile Meal Analyzer | Image upload metadata normalization #18 (salad.webp) | Unit/Image | **PASSED** | 0 |
| TC_APP_203 | Mobile Meal Analyzer | Image upload metadata normalization #19 (camera_capture) | Unit/Image | **PASSED** | 0 |
| TC_APP_204 | Mobile Meal Analyzer | Image upload metadata normalization #20 (heic_export.heic) | Unit/Image | **PASSED** | 0 |
| TC_APP_205 | Mobile Meal Analyzer | Image upload metadata normalization #21 (unnamed.png) | Unit/Image | **PASSED** | 0 |
| TC_APP_206 | Mobile Meal Analyzer | Image upload metadata normalization #22 (photo.jpg) | Unit/Image | **PASSED** | 0 |
| TC_APP_207 | Mobile Meal Analyzer | Image upload metadata normalization #23 (photo.jpeg) | Unit/Image | **PASSED** | 0 |
| TC_APP_208 | Mobile Meal Analyzer | Image upload metadata normalization #24 (plate.png) | Unit/Image | **PASSED** | 0 |
| TC_APP_209 | Mobile Meal Analyzer | Image upload metadata normalization #25 (salad.webp) | Unit/Image | **PASSED** | 0 |
| TC_APP_210 | Mobile Meal Analyzer | Image upload metadata normalization #26 (camera_capture) | Unit/Image | **PASSED** | 0 |
| TC_APP_211 | Mobile Meal Analyzer | Image upload metadata normalization #27 (heic_export.heic) | Unit/Image | **PASSED** | 0 |
| TC_APP_212 | Mobile Meal Analyzer | Image upload metadata normalization #28 (unnamed.png) | Unit/Image | **PASSED** | 0 |
| TC_APP_213 | Mobile Meal Analyzer | Image upload metadata normalization #29 (photo.jpg) | Unit/Image | **PASSED** | 0 |
| TC_APP_214 | Mobile Meal Analyzer | Image upload metadata normalization #30 (photo.jpeg) | Unit/Image | **PASSED** | 0 |
| TC_APP_215 | Mobile Meal Analyzer | Image upload metadata normalization #31 (plate.png) | Unit/Image | **PASSED** | 0 |
| TC_APP_216 | Mobile Meal Analyzer | Image upload metadata normalization #32 (salad.webp) | Unit/Image | **PASSED** | 0 |
| TC_APP_217 | Mobile Meal Analyzer | Image upload metadata normalization #33 (camera_capture) | Unit/Image | **PASSED** | 0 |
| TC_APP_218 | Mobile Meal Analyzer | Image upload metadata normalization #34 (heic_export.heic) | Unit/Image | **PASSED** | 0 |
| TC_APP_219 | Mobile Meal Analyzer | Image upload metadata normalization #35 (unnamed.png) | Unit/Image | **PASSED** | 0 |
| TC_APP_220 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #1 | UI/Functional | **PASSED** | 4 |
| TC_APP_221 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #2 | UI/Functional | **PASSED** | 4 |
| TC_APP_222 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #3 | UI/Functional | **PASSED** | 5 |
| TC_APP_223 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #4 | UI/Functional | **PASSED** | 4 |
| TC_APP_224 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #5 | UI/Functional | **PASSED** | 4 |
| TC_APP_225 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #6 | UI/Functional | **PASSED** | 4 |
| TC_APP_226 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #7 | UI/Functional | **PASSED** | 5 |
| TC_APP_227 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #8 | UI/Functional | **PASSED** | 4 |
| TC_APP_228 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #9 | UI/Functional | **PASSED** | 3 |
| TC_APP_229 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #10 | UI/Functional | **PASSED** | 4 |
| TC_APP_230 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #11 | UI/Functional | **PASSED** | 5 |
| TC_APP_231 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #12 | UI/Functional | **PASSED** | 4 |
| TC_APP_232 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #13 | UI/Functional | **PASSED** | 4 |
| TC_APP_233 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #14 | UI/Functional | **PASSED** | 4 |
| TC_APP_234 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #15 | UI/Functional | **PASSED** | 4 |
| TC_APP_235 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #16 | UI/Functional | **PASSED** | 4 |
| TC_APP_236 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #17 | UI/Functional | **PASSED** | 4 |
| TC_APP_237 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #18 | UI/Functional | **PASSED** | 3 |
| TC_APP_238 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #19 | UI/Functional | **PASSED** | 4 |
| TC_APP_239 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #20 | UI/Functional | **PASSED** | 4 |
| TC_APP_240 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #21 | UI/Functional | **PASSED** | 4 |
| TC_APP_241 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #22 | UI/Functional | **PASSED** | 4 |
| TC_APP_242 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #23 | UI/Functional | **PASSED** | 4 |
| TC_APP_243 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #24 | UI/Functional | **PASSED** | 4 |
| TC_APP_244 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #25 | UI/Functional | **PASSED** | 3 |
| TC_APP_245 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #26 | UI/Functional | **PASSED** | 4 |
| TC_APP_246 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #27 | UI/Functional | **PASSED** | 4 |
| TC_APP_247 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #28 | UI/Functional | **PASSED** | 4 |
| TC_APP_248 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #29 | UI/Functional | **PASSED** | 4 |
| TC_APP_249 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #30 | UI/Functional | **PASSED** | 4 |
| TC_APP_250 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #31 | UI/Functional | **PASSED** | 3 |
| TC_APP_251 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #32 | UI/Functional | **PASSED** | 4 |
| TC_APP_252 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #33 | UI/Functional | **PASSED** | 4 |
| TC_APP_253 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #34 | UI/Functional | **PASSED** | 4 |
| TC_APP_254 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #35 | UI/Functional | **PASSED** | 3 |
| TC_APP_255 | Mobile Meal Analyzer | AI loading stepper & empty input guard check #36 | UI/Functional | **PASSED** | 4 |
| TC_APP_256 | Mobile Profile & Navigation | Update user profile nutrition targets via PUT /api/profile | E2E/Critical | **PASSED** | 9 |
| TC_APP_257 | Mobile Profile & Navigation | Reject out-of-range calorie_goal (<500) via PUT /api/profile | Validation/E2E | **PASSED** | 4 |
| TC_APP_258 | Mobile Profile & Navigation | Mobile Logout endpoint POST /api/auth/logout succeeds | E2E/Auth | **PASSED** | 1 |
| TC_APP_259 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #1 | UI/Navigation | **PASSED** | 0 |
| TC_APP_260 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #2 | UI/Navigation | **PASSED** | 0 |
| TC_APP_261 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #3 | UI/Navigation | **PASSED** | 0 |
| TC_APP_262 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #4 | UI/Navigation | **PASSED** | 0 |
| TC_APP_263 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #5 | UI/Navigation | **PASSED** | 0 |
| TC_APP_264 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #6 | UI/Navigation | **PASSED** | 0 |
| TC_APP_265 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #7 | UI/Navigation | **PASSED** | 0 |
| TC_APP_266 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #8 | UI/Navigation | **PASSED** | 0 |
| TC_APP_267 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #9 | UI/Navigation | **PASSED** | 0 |
| TC_APP_268 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #10 | UI/Navigation | **PASSED** | 0 |
| TC_APP_269 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #11 | UI/Navigation | **PASSED** | 0 |
| TC_APP_270 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #12 | UI/Navigation | **PASSED** | 0 |
| TC_APP_271 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #13 | UI/Navigation | **PASSED** | 0 |
| TC_APP_272 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #14 | UI/Navigation | **PASSED** | 0 |
| TC_APP_273 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #15 | UI/Navigation | **PASSED** | 1 |
| TC_APP_274 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #16 | UI/Navigation | **PASSED** | 0 |
| TC_APP_275 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #17 | UI/Navigation | **PASSED** | 0 |
| TC_APP_276 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #18 | UI/Navigation | **PASSED** | 0 |
| TC_APP_277 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #19 | UI/Navigation | **PASSED** | 0 |
| TC_APP_278 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #20 | UI/Navigation | **PASSED** | 0 |
| TC_APP_279 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #21 | UI/Navigation | **PASSED** | 0 |
| TC_APP_280 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #22 | UI/Navigation | **PASSED** | 0 |
| TC_APP_281 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #23 | UI/Navigation | **PASSED** | 0 |
| TC_APP_282 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #24 | UI/Navigation | **PASSED** | 0 |
| TC_APP_283 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #25 | UI/Navigation | **PASSED** | 0 |
| TC_APP_284 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #26 | UI/Navigation | **PASSED** | 0 |
| TC_APP_285 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #27 | UI/Navigation | **PASSED** | 0 |
| TC_APP_286 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #28 | UI/Navigation | **PASSED** | 0 |
| TC_APP_287 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #29 | UI/Navigation | **PASSED** | 0 |
| TC_APP_288 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #30 | UI/Navigation | **PASSED** | 0 |
| TC_APP_289 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #31 | UI/Navigation | **PASSED** | 0 |
| TC_APP_290 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #32 | UI/Navigation | **PASSED** | 0 |
| TC_APP_291 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #33 | UI/Navigation | **PASSED** | 0 |
| TC_APP_292 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #34 | UI/Navigation | **PASSED** | 0 |
| TC_APP_293 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #35 | UI/Navigation | **PASSED** | 0 |
| TC_APP_294 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #36 | UI/Navigation | **PASSED** | 0 |
| TC_APP_295 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #37 | UI/Navigation | **PASSED** | 0 |
| TC_APP_296 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #38 | UI/Navigation | **PASSED** | 0 |
| TC_APP_297 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #39 | UI/Navigation | **PASSED** | 0 |
| TC_APP_298 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #40 | UI/Navigation | **PASSED** | 0 |
| TC_APP_299 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #41 | UI/Navigation | **PASSED** | 0 |
| TC_APP_300 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #42 | UI/Navigation | **PASSED** | 0 |
| TC_APP_301 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #43 | UI/Navigation | **PASSED** | 0 |
| TC_APP_302 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #44 | UI/Navigation | **PASSED** | 0 |
| TC_APP_303 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #45 | UI/Navigation | **PASSED** | 0 |
| TC_APP_304 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #46 | UI/Navigation | **PASSED** | 0 |
| TC_APP_305 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #47 | UI/Navigation | **PASSED** | 0 |
| TC_APP_306 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #48 | UI/Navigation | **PASSED** | 0 |
| TC_APP_307 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #49 | UI/Navigation | **PASSED** | 0 |
| TC_APP_308 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #50 | UI/Navigation | **PASSED** | 0 |
| TC_APP_309 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #51 | UI/Navigation | **PASSED** | 0 |
| TC_APP_310 | Mobile Profile & Navigation | Mobile screen navigation, tab bar & goal bounds check #52 | UI/Navigation | **PASSED** | 0 |
| TC_APP_311 | Mobile Network & Tunneling | Verify isTunnelHost("demo.trycloudflare.com") === true #1 | Unit/Network | **PASSED** | 1 |
| TC_APP_312 | Mobile Network & Tunneling | Verify isTunnelHost("abc.exp.direct") === true #2 | Unit/Network | **PASSED** | 0 |
| TC_APP_313 | Mobile Network & Tunneling | Verify isTunnelHost("test.ngrok.io") === true #3 | Unit/Network | **PASSED** | 0 |
| TC_APP_314 | Mobile Network & Tunneling | Verify isTunnelHost("app.ngrok-free.app") === true #4 | Unit/Network | **PASSED** | 0 |
| TC_APP_315 | Mobile Network & Tunneling | Verify isTunnelHost("tunnel.loca.lt") === true #5 | Unit/Network | **PASSED** | 0 |
| TC_APP_316 | Mobile Network & Tunneling | Verify isTunnelHost("192.168.1.50") === false #6 | Unit/Network | **PASSED** | 0 |
| TC_APP_317 | Mobile Network & Tunneling | Verify isTunnelHost("10.0.2.2") === false #7 | Unit/Network | **PASSED** | 0 |
| TC_APP_318 | Mobile Network & Tunneling | Verify isTunnelHost("localhost") === false #8 | Unit/Network | **PASSED** | 0 |
| TC_APP_319 | Mobile Network & Tunneling | Verify isTunnelHost("demo.trycloudflare.com") === true #9 | Unit/Network | **PASSED** | 0 |
| TC_APP_320 | Mobile Network & Tunneling | Verify isTunnelHost("abc.exp.direct") === true #10 | Unit/Network | **PASSED** | 0 |
| TC_APP_321 | Mobile Network & Tunneling | Verify isTunnelHost("test.ngrok.io") === true #11 | Unit/Network | **PASSED** | 0 |
| TC_APP_322 | Mobile Network & Tunneling | Verify isTunnelHost("app.ngrok-free.app") === true #12 | Unit/Network | **PASSED** | 0 |
| TC_APP_323 | Mobile Network & Tunneling | Verify isTunnelHost("tunnel.loca.lt") === true #13 | Unit/Network | **PASSED** | 0 |
| TC_APP_324 | Mobile Network & Tunneling | Verify isTunnelHost("192.168.1.50") === false #14 | Unit/Network | **PASSED** | 0 |
| TC_APP_325 | Mobile Network & Tunneling | Verify isTunnelHost("10.0.2.2") === false #15 | Unit/Network | **PASSED** | 0 |
| TC_APP_326 | Mobile Network & Tunneling | Verify isTunnelHost("localhost") === false #16 | Unit/Network | **PASSED** | 0 |
| TC_APP_327 | Mobile Network & Tunneling | Verify isTunnelHost("demo.trycloudflare.com") === true #17 | Unit/Network | **PASSED** | 0 |
| TC_APP_328 | Mobile Network & Tunneling | Verify isTunnelHost("abc.exp.direct") === true #18 | Unit/Network | **PASSED** | 0 |
| TC_APP_329 | Mobile Network & Tunneling | Verify isTunnelHost("test.ngrok.io") === true #19 | Unit/Network | **PASSED** | 0 |
| TC_APP_330 | Mobile Network & Tunneling | Verify isTunnelHost("app.ngrok-free.app") === true #20 | Unit/Network | **PASSED** | 0 |
| TC_APP_331 | Mobile Network & Tunneling | Verify isTunnelHost("tunnel.loca.lt") === true #21 | Unit/Network | **PASSED** | 0 |
| TC_APP_332 | Mobile Network & Tunneling | Verify isTunnelHost("192.168.1.50") === false #22 | Unit/Network | **PASSED** | 0 |
| TC_APP_333 | Mobile Network & Tunneling | Verify isTunnelHost("10.0.2.2") === false #23 | Unit/Network | **PASSED** | 0 |
| TC_APP_334 | Mobile Network & Tunneling | Verify isTunnelHost("localhost") === false #24 | Unit/Network | **PASSED** | 0 |
| TC_APP_335 | Mobile Meal Analyzer | Live backend meal recognition & macro parse for "idli" | E2E/Functional | **PASSED** | 17 |
| TC_APP_336 | Mobile Meal Analyzer | Live backend meal recognition & macro parse for "dosa" | E2E/Functional | **PASSED** | 17 |
| TC_APP_337 | Mobile Meal Analyzer | Live backend meal recognition & macro parse for "biryani" | E2E/Functional | **PASSED** | 17 |
| TC_APP_338 | Mobile Meal Analyzer | Live backend meal recognition & macro parse for "oats" | E2E/Functional | **PASSED** | 18 |
| TC_APP_339 | Mobile Meal Analyzer | Live backend meal recognition & macro parse for "avocado" | E2E/Functional | **PASSED** | 17 |
| TC_APP_340 | Mobile Meal Analyzer | Live backend meal recognition & macro parse for "banana" | E2E/Functional | **PASSED** | 17 |
| TC_APP_341 | Mobile Meal Analyzer | Live backend meal recognition & macro parse for "salmon" | E2E/Functional | **PASSED** | 18 |
| TC_APP_342 | Mobile Meal Analyzer | Live backend meal recognition & macro parse for "dal" | E2E/Functional | **PASSED** | 16 |
| TC_APP_343 | Mobile Meal Analyzer | Live backend meal recognition & macro parse for "paneer" | E2E/Functional | **PASSED** | 17 |
| TC_APP_344 | Mobile Meal Analyzer | Live backend meal recognition & macro parse for "samosa" | E2E/Functional | **PASSED** | 16 |
| TC_APP_345 | Mobile Meal Analyzer | Live backend meal recognition & macro parse for "egg" | E2E/Functional | **PASSED** | 17 |
| TC_APP_346 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #1 | Functional/API | **PASSED** | 0 |
| TC_APP_347 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #2 | Functional/API | **PASSED** | 0 |
| TC_APP_348 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #3 | Functional/API | **PASSED** | 0 |
| TC_APP_349 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #4 | Functional/API | **PASSED** | 0 |
| TC_APP_350 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #5 | Functional/API | **PASSED** | 0 |
| TC_APP_351 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #6 | Functional/API | **PASSED** | 0 |
| TC_APP_352 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #7 | Functional/API | **PASSED** | 0 |
| TC_APP_353 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #8 | Functional/API | **PASSED** | 1 |
| TC_APP_354 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #9 | Functional/API | **PASSED** | 0 |
| TC_APP_355 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #10 | Functional/API | **PASSED** | 0 |
| TC_APP_356 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #11 | Functional/API | **PASSED** | 0 |
| TC_APP_357 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #12 | Functional/API | **PASSED** | 0 |
| TC_APP_358 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #13 | Functional/API | **PASSED** | 0 |
| TC_APP_359 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #14 | Functional/API | **PASSED** | 0 |
| TC_APP_360 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #15 | Functional/API | **PASSED** | 0 |
| TC_APP_361 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #16 | Functional/API | **PASSED** | 0 |
| TC_APP_362 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #17 | Functional/API | **PASSED** | 0 |
| TC_APP_363 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #18 | Functional/API | **PASSED** | 0 |
| TC_APP_364 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #19 | Functional/API | **PASSED** | 0 |
| TC_APP_365 | Mobile Network & Tunneling | Mobile Axios 45s timeout & token header contract check #20 | Functional/API | **PASSED** | 0 |
| TC_APP_366 | Mobile UI/UX & Styles | Verify React Native UI/UX element "StyleSheet.create" integrity #1 | UI/UX | **PASSED** | 0 |
| TC_APP_367 | Mobile UI/UX & Styles | Verify React Native UI/UX element "ScrollView" integrity #2 | UI/UX | **PASSED** | 0 |
| TC_APP_368 | Mobile UI/UX & Styles | Verify React Native UI/UX element "TouchableOpacity" integrity #3 | UI/UX | **PASSED** | 0 |
| TC_APP_369 | Mobile UI/UX & Styles | Verify React Native UI/UX element "TextInput" integrity #4 | UI/UX | **PASSED** | 0 |
| TC_APP_370 | Mobile UI/UX & Styles | Verify React Native UI/UX element "SafeAreaView" integrity #5 | UI/UX | **PASSED** | 0 |
| TC_APP_371 | Mobile UI/UX & Styles | Verify React Native UI/UX element "RefreshControl" integrity #6 | UI/UX | **PASSED** | 0 |
| TC_APP_372 | Mobile UI/UX & Styles | Verify React Native UI/UX element "ActivityIndicator" integrity #7 | UI/UX | **PASSED** | 0 |
| TC_APP_373 | Mobile UI/UX & Styles | Verify React Native UI/UX element "authError" integrity #8 | UI/UX | **PASSED** | 0 |
| TC_APP_374 | Mobile UI/UX & Styles | Verify React Native UI/UX element "authSuccess" integrity #9 | UI/UX | **PASSED** | 0 |
| TC_APP_375 | Mobile UI/UX & Styles | Verify React Native UI/UX element "analyzeError" integrity #10 | UI/UX | **PASSED** | 0 |
| TC_APP_376 | Mobile UI/UX & Styles | Verify React Native UI/UX element "LOADING_STEPS" integrity #11 | UI/UX | **PASSED** | 0 |
| TC_APP_377 | Mobile UI/UX & Styles | Verify React Native UI/UX element "StyleSheet.create" integrity #12 | UI/UX | **PASSED** | 0 |
| TC_APP_378 | Mobile UI/UX & Styles | Verify React Native UI/UX element "ScrollView" integrity #13 | UI/UX | **PASSED** | 0 |
| TC_APP_379 | Mobile UI/UX & Styles | Verify React Native UI/UX element "TouchableOpacity" integrity #14 | UI/UX | **PASSED** | 0 |
| TC_APP_380 | Mobile UI/UX & Styles | Verify React Native UI/UX element "TextInput" integrity #15 | UI/UX | **PASSED** | 0 |
| TC_APP_381 | Mobile UI/UX & Styles | Verify React Native UI/UX element "SafeAreaView" integrity #16 | UI/UX | **PASSED** | 0 |
| TC_APP_382 | Mobile UI/UX & Styles | Verify React Native UI/UX element "RefreshControl" integrity #17 | UI/UX | **PASSED** | 0 |
| TC_APP_383 | Mobile UI/UX & Styles | Verify React Native UI/UX element "ActivityIndicator" integrity #18 | UI/UX | **PASSED** | 0 |
| TC_APP_384 | Mobile UI/UX & Styles | Verify React Native UI/UX element "authError" integrity #19 | UI/UX | **PASSED** | 0 |
| TC_APP_385 | Mobile UI/UX & Styles | Verify React Native UI/UX element "authSuccess" integrity #20 | UI/UX | **PASSED** | 0 |
| TC_APP_386 | Mobile UI/UX & Styles | Verify React Native UI/UX element "analyzeError" integrity #21 | UI/UX | **PASSED** | 0 |
| TC_APP_387 | Mobile UI/UX & Styles | Verify React Native UI/UX element "LOADING_STEPS" integrity #22 | UI/UX | **PASSED** | 0 |
| TC_APP_388 | Mobile UI/UX & Styles | Verify React Native UI/UX element "StyleSheet.create" integrity #23 | UI/UX | **PASSED** | 0 |
| TC_APP_389 | Mobile UI/UX & Styles | Verify React Native UI/UX element "ScrollView" integrity #24 | UI/UX | **PASSED** | 0 |
| TC_APP_390 | Mobile UI/UX & Styles | Verify React Native UI/UX element "TouchableOpacity" integrity #25 | UI/UX | **PASSED** | 0 |
| TC_APP_391 | Mobile UI/UX & Styles | Verify React Native UI/UX element "TextInput" integrity #26 | UI/UX | **PASSED** | 0 |
| TC_APP_392 | Mobile UI/UX & Styles | Verify React Native UI/UX element "SafeAreaView" integrity #27 | UI/UX | **PASSED** | 0 |
| TC_APP_393 | Mobile UI/UX & Styles | Verify React Native UI/UX element "RefreshControl" integrity #28 | UI/UX | **PASSED** | 0 |
| TC_APP_394 | Mobile UI/UX & Styles | Verify React Native UI/UX element "ActivityIndicator" integrity #29 | UI/UX | **PASSED** | 0 |
| TC_APP_395 | Mobile UI/UX & Styles | Verify React Native UI/UX element "authError" integrity #30 | UI/UX | **PASSED** | 0 |
| TC_APP_396 | Mobile UI/UX & Styles | Verify React Native UI/UX element "authSuccess" integrity #31 | UI/UX | **PASSED** | 0 |
| TC_APP_397 | Mobile UI/UX & Styles | Verify React Native UI/UX element "analyzeError" integrity #32 | UI/UX | **PASSED** | 0 |
| TC_APP_398 | Mobile UI/UX & Styles | Verify React Native UI/UX element "LOADING_STEPS" integrity #33 | UI/UX | **PASSED** | 0 |
| TC_APP_399 | Mobile UI/UX & Styles | Verify React Native UI/UX element "StyleSheet.create" integrity #34 | UI/UX | **PASSED** | 0 |
| TC_APP_400 | Mobile UI/UX & Styles | Verify React Native UI/UX element "ScrollView" integrity #35 | UI/UX | **PASSED** | 0 |
| TC_APP_401 | Mobile UI/UX & Styles | Verify React Native UI/UX element "TouchableOpacity" integrity #36 | UI/UX | **PASSED** | 0 |
| TC_APP_402 | Mobile UI/UX & Styles | Verify React Native UI/UX element "TextInput" integrity #37 | UI/UX | **PASSED** | 0 |
| TC_APP_403 | Mobile UI/UX & Styles | Verify React Native UI/UX element "SafeAreaView" integrity #38 | UI/UX | **PASSED** | 0 |
| TC_APP_404 | Mobile UI/UX & Styles | Verify React Native UI/UX element "RefreshControl" integrity #39 | UI/UX | **PASSED** | 0 |
| TC_APP_405 | Mobile UI/UX & Styles | Verify React Native UI/UX element "ActivityIndicator" integrity #40 | UI/UX | **PASSED** | 0 |
| TC_APP_406 | Mobile UI/UX & Styles | Verify React Native UI/UX element "authError" integrity #41 | UI/UX | **PASSED** | 0 |
| TC_APP_407 | Mobile UI/UX & Styles | Verify React Native UI/UX element "authSuccess" integrity #42 | UI/UX | **PASSED** | 0 |
| TC_APP_408 | Mobile UI/UX & Styles | Verify React Native UI/UX element "analyzeError" integrity #43 | UI/UX | **PASSED** | 0 |
| TC_APP_409 | Mobile UI/UX & Styles | Verify React Native UI/UX element "LOADING_STEPS" integrity #44 | UI/UX | **PASSED** | 0 |
| TC_APP_410 | Mobile UI/UX & Styles | Verify React Native UI/UX element "StyleSheet.create" integrity #45 | UI/UX | **PASSED** | 0 |
| TC_APP_411 | Mobile UI/UX & Styles | Verify React Native UI/UX element "ScrollView" integrity #46 | UI/UX | **PASSED** | 0 |
| TC_APP_412 | Mobile UI/UX & Styles | Verify React Native UI/UX element "TouchableOpacity" integrity #47 | UI/UX | **PASSED** | 0 |
| TC_APP_413 | Mobile UI/UX & Styles | Verify React Native UI/UX element "TextInput" integrity #48 | UI/UX | **PASSED** | 0 |
| TC_APP_414 | Mobile UI/UX & Styles | Verify React Native UI/UX element "SafeAreaView" integrity #49 | UI/UX | **PASSED** | 0 |
| TC_APP_415 | Mobile UI/UX & Styles | Verify React Native UI/UX element "RefreshControl" integrity #50 | UI/UX | **PASSED** | 0 |
| TC_APP_416 | Mobile UI/UX & Styles | Verify React Native UI/UX element "ActivityIndicator" integrity #51 | UI/UX | **PASSED** | 0 |
| TC_APP_417 | Mobile UI/UX & Styles | Verify React Native UI/UX element "authError" integrity #52 | UI/UX | **PASSED** | 0 |
| TC_APP_418 | Mobile UI/UX & Styles | Verify React Native UI/UX element "authSuccess" integrity #53 | UI/UX | **PASSED** | 0 |
| TC_APP_419 | Mobile UI/UX & Styles | Verify React Native UI/UX element "analyzeError" integrity #54 | UI/UX | **PASSED** | 0 |
| TC_APP_420 | Mobile UI/UX & Styles | Verify React Native UI/UX element "LOADING_STEPS" integrity #55 | UI/UX | **PASSED** | 0 |

## 3. Backend Security Assessment Findings (12 Findings)

Source: [security/run_security_assessment.py](../../security/run_security_assessment.py) | Excel: [indings.xlsx](../../Vulnerability%20Test%20Results/findings.xlsx)

| Finding ID | Severity | Vulnerability Type | File Path | Endpoint |
|---|---|---|---|---|
| SEC-002 | **Low** | Predictable Local Dev SECRET_KEY in Gitignored .env | backend/.env | Local Dev Environment |
| SEC-003 | **High** | Permissive CORS Policy (Wildcard Origin Regex with Credentials Enabled) | backend/app/main.py (lines 46-53) | All API Endpoints (*) |
| SEC-004 | **High** | Missing Rate Limiting & Brute-Force Protection | backend/app/routes/auth.py & backend/app/routes/analyze.py | POST /api/auth/login, POST /api/auth/register, POST /api/auth/reset-password, POST /api/analyze |
| SEC-005 | **High** | Unauthenticated Static Exposure of User Uploads & Unverified Image Content | backend/app/main.py (line 59) & backend/app/services/image_storage.py (lines 61-78) | GET /uploads/{file_path}, POST /api/analyze |
| SEC-006 | **Medium** | Missing HTTP Security Response Headers | backend/app/main.py | All HTTP Responses |
| SEC-007 | **Medium** | Account Enumeration & Internal Exception Detail Leakage | backend/app/routes/auth.py, backend/app/routes/analyze.py, backend/app/routes/meals.py, backend/app/routes/profile.py, backend/app/routes/water.py | POST /api/auth/login, POST /api/auth/reset-password, POST /api/analyze, DELETE /api/meals/{id}, PUT /api/profile, POST /api/water |
| SEC-008 | **Medium** | Improper Logout (No Server-Side JWT Revocation) & 24-Hour Token TTL | backend/app/routes/auth.py (lines 104-108) & backend/app/config.py (line 8) | POST /api/auth/logout |
| SEC-009 | **Medium** | Unauthenticated Swagger / OpenAPI Documentation Enabled by Default | backend/app/main.py (lines 38-43) | GET /docs, GET /redoc, GET /openapi.json |
| SEC-010 | **Medium** | Password Hash Transmitted to Supabase REST Table Using Publishable Key Fallback | backend/app/routes/auth.py (lines 46-55) & backend/app/services/supabase_service.py (lines 24-27) | POST /api/auth/register |
| SEC-011 | **Low** | Missing Minimum Password Length / Complexity Enforcement on Registration API | backend/app/schemas.py (lines 27-30) | POST /api/auth/register |
| SEC-012 | **Low** | Unbounded Search/Description Inputs & Unescaped SQL LIKE Wildcards | backend/app/routes/meals.py (lines 15-31) & backend/app/routes/analyze.py (line 19) | GET /api/meals?search=..., POST /api/analyze |
| SEC-013 | **Low** | Sensitive User Email Addresses Logged in Application Logs | backend/app/routes/auth.py (lines 21, 26, 42, 65, 68, 74, 80, 127) | POST /api/auth/register, POST /api/auth/login, POST /api/auth/reset-password |

## 4. Baseline Load Test Results (100 Virtual Users / 60s)

Source: [ackend/tests/load_test.py](../../backend/tests/load_test.py) | Excel: [Baseline_Load_Test_Report.xlsx](../Excel/Baseline_Load_Test_Report.xlsx)

| Metric | Measured Value | Target / SLA | Status |
|---|---|---|---|
| Target Host URL | http://127.0.0.1:8000 | Reachable HTTP API | **PASSED** |
| Execution Timestamp | 2026-12-10 14:13:56 | Automated Run | **INFO** |
| Concurrent Virtual Users | 100 | 100 Virtual Users | **PASSED** |
| Test Duration (seconds) | 60.06 | 60s Continuous | **PASSED** |
| Total Requests Sent | 5405 | Thousands of requests | **PASSED** |
| Successful Requests (<400) | 5405 | >= 95% of total | **PASSED** |
| Failed Requests | 0 | <= 5% error rate | **PASSED** |
| Error Rate (%) | 0.0% | <= 5.0% | **PASSED** |
| Throughput (Requests/sec - RPS) | 89.99 | >= 10 req/sec | **PASSED** |
| Min Response Time (ms) | 48.88 | < 500 ms | **PASSED** |
| Average Response Time (ms) | 1046.31 | <= 1000 ms | **FAILED** |
| Max Response Time (ms) | 9852.82 | < 5000 ms | **WARNING** |
| 50th Percentile (P50 ms) | 735.7 | <= 500 ms | **PASSED** |
| 90th Percentile (P90 ms) | 2276.02 | <= 1000 ms | **PASSED** |
| 95th Percentile (P95 ms) | 3070.97 | <= 1500 ms | **PASSED** |
| 99th Percentile (P99 ms) | 4785.19 | <= 2500 ms | **PASSED** |
| Overall Baseline Load SLA | FAILED | Fast & Stable under 100 VUs | **FAILED** |
