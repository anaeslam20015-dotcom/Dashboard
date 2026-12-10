import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// 1. استيراد ModuleRegistry و AllCommunityModule
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';

// 2. تسجيل كل وحدات النسخة المجانية قبل تشغيل التطبيق
ModuleRegistry.registerModules([AllCommunityModule]);

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
