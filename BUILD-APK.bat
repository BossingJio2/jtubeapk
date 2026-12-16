@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1 || (echo Install Node.js 24 or newer first. & goto fail)
node -e "process.exit(Math.max(24,Number(process.versions.node.split('.')[0]))===Number(process.versions.node.split('.')[0])?0:1)" || (echo Node.js 24 or newer is required. & goto fail)
if not defined ANDROID_HOME if defined ANDROID_SDK_ROOT set "ANDROID_HOME=%ANDROID_SDK_ROOT%"
if not defined ANDROID_HOME set "ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk"
if not exist "%ANDROID_HOME%\platforms\android-37" (echo Install Android SDK Platform 37 via Android Studio SDK Manager. & goto fail)
if not defined JAVA_HOME if exist "%ProgramFiles%\Android\Android Studio\jbr\bin\java.exe" set "JAVA_HOME=%ProgramFiles%\Android\Android Studio\jbr"
call npm ci || goto fail
call npm run android:apk || goto fail
explorer "%CD%\apk"
echo APK created successfully.
pause
exit /b 0
:fail
echo Build failed. Read the error above and ANDROID-BUILD.md.
pause
exit /b 1
