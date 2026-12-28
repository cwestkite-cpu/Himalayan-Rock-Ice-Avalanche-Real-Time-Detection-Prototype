// Phone features for the store apps: notifications, vibration, screen kept on, back button.
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Haptics, NotificationType } from '@capacitor/haptics';
import { KeepAwake } from '@capacitor-community/keep-awake';
import { App } from '@capacitor/app';
if (Capacitor.isNativePlatform()) {
  let perm = 'default', id = 1; const map = p => p.display === 'granted' ? 'granted' : p.display === 'denied' ? 'denied' : 'default';
  LocalNotifications.checkPermissions().then(p => { perm = map(p); }).catch(() => {});
  if (Capacitor.getPlatform() === 'android') addEventListener('DOMContentLoaded', () => { LocalNotifications.createChannel({ id:'alerts', name:{ ko:'관측 알림', ne:'मापन सूचना' }[document.documentElement.lang] || 'Detection notices', importance:5, visibility:1, vibration:true }).catch(() => {}); }); // after the language is set
  const ask = async () => { try { perm = map(await LocalNotifications.requestPermissions()); } catch {} return perm; };
  // the page uses the web Notification API, which phone web views do not have
  window.Notification = class { constructor(title, o = {}) {
      Haptics.notification({ type:NotificationType.Warning }).catch(() => {});
      LocalNotifications.schedule({ notifications:[{ id:id++, title, body:o.body || '', channelId:'alerts' }] }).catch(() => {}); }
    static get permission() { return perm; }
    static requestPermission(cb) { return ask().then(p => { if (cb) cb(p); return p; }); } };
  window.RID_NATIVE = { askNotifications:ask };
  KeepAwake.keepAwake().catch(() => {});
  App.addListener('backButton', () => { if (!(window.RID_BACK && window.RID_BACK())) App.minimizeApp(); });
}
