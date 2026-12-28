// Finishes the generated Android / iOS project: icons, permissions, version, signing. Run by npm run android / ios.
import fs from 'node:fs'; import path from 'node:path';
const [which] = process.argv.slice(2), version = JSON.parse(fs.readFileSync('package.json')).version, build = process.env.BUILD_NUMBER || '1';
const edit = (f, fn) => { const a = fs.readFileSync(f, 'utf8'), b = fn(a); if (a === b) throw new Error('nothing changed in ' + f); fs.writeFileSync(f, b); };
if (which === 'android') {
  const res = 'android/app/src/main/res'; fs.cpSync('native-assets/android', res, { recursive:true });
  for (const d of fs.readdirSync(res)) { const s = path.join(res, d, 'splash.png'); if (fs.existsSync(s)) fs.copyFileSync('native-assets/splash-small.png', s); }
  edit('android/app/src/main/AndroidManifest.xml', x => x.includes('ACCESS_COARSE') ? x + '\n' : x.replace('<uses-permission android:name="android.permission.INTERNET" />', m => m + `
    <uses-permission android:name="android.permission.POST_NOTIFICATIONS" />
    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
    <uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
    <uses-feature android:name="android.hardware.location" android:required="false" />
    <uses-feature android:name="android.hardware.location.gps" android:required="false" />`));
  edit('android/app/build.gradle', x => x.replace('versionCode 1\n', `versionCode ${build}\n`).replace('versionName "1.0"', `versionName "${version}"`)
    .replace('    buildTypes {\n        release {', `    signingConfigs {
        release {
            if (System.getenv("ANDROID_KEYSTORE")) {
                storeFile file(System.getenv("ANDROID_KEYSTORE"))
                storePassword System.getenv("ANDROID_KEYSTORE_PASSWORD")
                keyAlias System.getenv("ANDROID_KEY_ALIAS")
                keyPassword System.getenv("ANDROID_KEY_PASSWORD")
            }
        }
    }
    buildTypes {
        release {
            if (System.getenv("ANDROID_KEYSTORE")) { signingConfig signingConfigs.release }`));
} else if (which === 'ios') {
  const A = 'ios/App/App/Assets.xcassets'; fs.copyFileSync('native-assets/icon-1024.png', A + '/AppIcon.appiconset/AppIcon-512@2x.png');
  for (const f of fs.readdirSync(A + '/Splash.imageset')) if (f.endsWith('.png')) fs.copyFileSync('native-assets/splash.png', A + '/Splash.imageset/' + f);
  edit('ios/App/App/Info.plist', x => x.replace('<string>armv7</string>', '<string>arm64</string>').replace('\t<key>LSRequiresIPhoneOS</key>', m => `	<key>CFBundleLocalizations</key>
	<array><string>en</string><string>ko</string><string>ne</string></array>
	<key>ITSAppUsesNonExemptEncryption</key>
	<false/>
	<key>NSLocationWhenInUseUsageDescription</key>
	<string>Marks you on the map and works out how far a detected event is from you. Your location stays on this phone.</string>
` + m));
  edit('ios/App/App.xcodeproj/project.pbxproj', x => x.replace(/MARKETING_VERSION = [^;]+;/g, `MARKETING_VERSION = ${version};`).replace(/CURRENT_PROJECT_VERSION = [^;]+;/g, `CURRENT_PROJECT_VERSION = ${build};`));
} else throw new Error('use: node native-setup.mjs android | ios');
console.log(which, 'ready', version, build);
