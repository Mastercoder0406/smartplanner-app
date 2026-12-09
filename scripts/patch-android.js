// Adds the Android permissions SmartPlanner needs (GPS + vibration) to the generated AndroidManifest.xml.
// Safe to run more than once: it only adds what is missing.
const fs = require('fs');
const file = 'android/app/src/main/AndroidManifest.xml';
if (!fs.existsSync(file)) { console.error('Cannot find ' + file + '. Run "npx cap add android" first.'); process.exit(1); }
let xml = fs.readFileSync(file, 'utf8');
const lines = [
  ['<uses-permission android:name="android.permission.INTERNET" />', 'android.permission.INTERNET'],
  ['<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />', 'android.permission.ACCESS_FINE_LOCATION'],
  ['<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />', 'android.permission.ACCESS_COARSE_LOCATION'],
  ['<uses-permission android:name="android.permission.VIBRATE" />', 'android.permission.VIBRATE'],
  ['<uses-feature android:name="android.hardware.location.gps" android:required="false" />', 'android.hardware.location.gps']
];
const missing = lines.filter(([, key]) => !xml.includes(key)).map(([l]) => '    ' + l);
if (missing.length) {
  if (!xml.includes('<application')) { console.error('Unexpected manifest, no <application> tag.'); process.exit(1); }
  xml = xml.replace(/(\s*)<application/, '\n' + missing.join('\n') + '\n$1<application');
  fs.writeFileSync(file, xml);
}
console.log(missing.length ? 'Added to AndroidManifest.xml:\n' + missing.join('\n') : 'AndroidManifest.xml already has all permissions.');
