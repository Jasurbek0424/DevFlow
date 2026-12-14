# DevFlow — Feature-Sliced Design Architecture

## 1. FSD nima?

Feature-Sliced Design (FSD) — frontend loyihasini biznes domenlari va mas'uliyatlar asosida qatlamlarga ajratish metodologiyasi.

DevFlow loyihasida FSD quyidagi maqsadlarda ishlatiladi:

- Kodni biznes domenlari bo'yicha tartibga solish.
- Komponentlar va logikalar orasidagi bog'liqlikni nazorat qilish.
- Loyihani kengaytirishni osonlashtirish.
- Har bir modulning mas'uliyatini aniq belgilash.
- Qayta foydalanish mumkin bo'lgan kodlarni ajratish.

## 2. FSD qatlamlari

DevFlow quyidagi FSD qatlamlaridan foydalanadi:

| Layer      | Responsibility                                                            |
| ---------- | ------------------------------------------------------------------------- |
| `app`      | Ilovaning global konfiguratsiyasi, routing, providers va global stillar.  |
| `pages`    | Foydalanuvchi ko'radigan sahifalar.                                       |
| `widgets`  | Bir nechta feature va entity'larni birlashtiradigan mustaqil UI bloklari. |
| `features` | Foydalanuvchi bajaradigan biznes harakatlari.                             |
| `entities` | Tizimning asosiy biznes obyektlari.                                       |
| `shared`   | Biznes domendan mustaqil qayta ishlatiladigan kodlar.                     |

## 3. Entities — biznes obyektlari

Entity — DevFlow tizimida mavjud bo'lgan asosiy biznes obyektini ifodalaydi.

| Entity          | Responsibility                                          | Sabab                                                                                                    |
| --------------- | ------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `tunnel`        | Tunnel ma'lumotlari, statusi va unga tegishli UI.       | Tunnel DevFlow'ning asosiy biznes obyektlaridan biri.                                                    |
| `request`       | HTTP request ma'lumotlari, metod, URL, headers va body. | HTTP request alohida ma'lumotlar modeli va holatiga ega.                                                 |
| `collection`    | Request'larni guruhlash va saqlash.                     | Collection mustaqil biznes obyekt bo'lib, bir nechta request'ni birlashtiradi.                           |
| `environment`   | API URL va o'zgaruvchilar konfiguratsiyasi.             | Environment request'larni turli muhitlarda bajarish uchun kerak bo'ladigan konfiguratsiyalarni saqlaydi. |
| `workspace`     | Foydalanuvchilar va resurslarni birlashtirish.          | Workspace jamoa va uning resurslarini birlashtiruvchi domen obyektidir.                                  |
| `traffic-event` | Tunnel orqali o'tgan HTTP trafik ma'lumotlari.          | Har bir trafik hodisasi alohida ma'lumot sifatida ko'rib chiqiladi.                                      |

Keyinchalik qo'shiladi: `user` va `session` (autentifikatsiya, workspace a'zolari). Qoida 5 bo'yicha ular birinchi real implementatsiya bilan yaratiladi.

### 3.1. `request`, `response` va `traffic-event` chegarasi

Bu uchtasi bir xil maydonlarga ega (method, URL, headers, body, status), lekin ma'nosi boshqa:

| Tushuncha       | Kim yaratadi                            | Qayerda turadi                    |
| --------------- | --------------------------------------- | --------------------------------- |
| `request`       | Foydalanuvchi API client'da tuzadi.     | `entities/request`                |
| `response`      | `request` bajarilganda paydo bo'ladi.   | `entities/request` ichida (model) |
| `traffic-event` | Tunnel orqali o'tgan trafikdan olinadi. | `entities/traffic-event`          |

**HTTP xabar tuzilmasi `shared` da.** `HttpMethod`, `HttpHeaders`, `HttpBody`, `HttpStatus` kabi tiplar HTTP protokolini ifodalaydi, DevFlow biznesini emas. Shuning uchun ular `shared/lib/http` da turadi va `request` hamda `traffic-event` ularni qayta ishlatadi. Backend bilan umumiy contract kerak bo'lganda ular `packages/` ga ko'chiriladi.

**`response` alohida entity emas.** Response mustaqil yashamaydi: u faqat request bajarilishining natijasi sifatida mavjud. Shuning uchun u `entities/request` modelining bir qismi. Request history ham shu juftlikni (request + response) saqlaydi.

## 4. Features — biznes harakatlari

Feature — foydalanuvchi biznes obyektlari ustida bajaradigan muayyan harakat yoki vazifani ifodalaydi.

| Feature              | Responsibility                                | Sabab                                                                       |
| -------------------- | --------------------------------------------- | --------------------------------------------------------------------------- |
| `send-request`       | HTTP request yuborish.                        | Foydalanuvchiga API bilan muloqot qilish imkonini beradi.                   |
| `manage-collection`  | Collection yaratish, tahrirlash va o'chirish. | Collection'larni boshqarish foydalanuvchi bajaradigan biznes harakatidir.   |
| `manage-environment` | Environment sozlamalarini boshqarish.         | Foydalanuvchi API muhitlarini yaratishi va sozlashi mumkin.                 |
| `start-stop-tunnel`  | Tunnel'ni ishga tushirish va to'xtatish.      | Tunnel holatini o'zgartirish foydalanuvchi tomonidan bajariladigan amaldir. |
| `filter-traffic`     | Trafik yozuvlarini filterlash.                | Foydalanuvchi kerakli trafik ma'lumotlarini izlab topishi mumkin.           |
| `manage-workspace`   | Workspace'ni boshqarish.                      | Workspace va uning resurslarini boshqarish foydalanuvchi harakatidir.       |
| `create-tunnel`      | Yangi tunnel yaratish va sozlash.             | Tunnel yaratish start/stop'dan alohida foydalanuvchi ssenariysi.            |

> **Eslatma:** `manage-*` nomlari vaqtinchalik. "Manage" ichiga yaratish, tahrirlash va o'chirish yig'ilib, slice tez kattalashadi. Implementatsiya paytida ular aniq harakatlarga bo'linadi: `create-collection`, `rename-collection`, `delete-collection` va hokazo.

## 5. Entity va Feature o'rtasidagi farq

Misol: Tunnel'ni start/stop qilish tugmasi.

Bu tugma `entities/tunnel` emas, balki `features/start-stop-tunnel` qatlamiga tegishli.

Sababi:

- `entities/tunnel` tunnel'ning o'zini ifodalaydi: uning modeli, statusi va tunnel'ga tegishli UI elementlari.
- `features/start-stop-tunnel` esa tunnel'ni ishga tushirish va to'xtatish biznes logikasini bajaradi.

Entity obyektni ifodalaydi, Feature esa shu obyekt ustida bajariladigan harakatni ifodalaydi.

Feature entity'dan foydalanishi mumkin, lekin entity o'zini boshqaradigan feature'ga bog'lanmasligi kerak.

## 6. Dependency qoidalari

FSD qatlamlari orasidagi asosiy bog'liqlik qoidasi:

Yuqori qatlam quyi qatlamdan foydalanishi mumkin, lekin quyi qatlam yuqori qatlamga bog'lanmasligi kerak.

Ruxsat etilgan yo'nalish:

`app → pages → widgets → features → entities → shared`

Misollar:

- `features/send-request` `entities/request` dan foydalanishi mumkin.
- `widgets/traffic-panel` `features/filter-traffic` va `entities/traffic-event` dan foydalanishi mumkin.
- `entities/tunnel` `features/start-stop-tunnel` dan foydalanmasligi kerak.
- `shared/ui` hech qanday biznes entity yoki feature'ga bog'lanmasligi kerak.

### 6.1. Public API

Har bir slice tashqariga faqat `index.ts` orqali ochiladi. Yuqori qatlam slice'ning ichki fayllariga murojaat qilmaydi:

- ✅ `import { TunnelCard } from "@/entities/tunnel";`
- ❌ `import { TunnelCard } from "@/entities/tunnel/ui/TunnelCard";`

### 6.2. Bir qatlamdagi slice'lar bir-biridan import qilmaydi

`features/send-request` boshqa feature'dan, `entities/tunnel` boshqa entity'dan import qilmaydi, hatto public API orqali ham. Public API faqat **yuqori** qatlamlar uchun.

Ikki slice birga ishlashi kerak bo'lsa, ular yuqori qatlamda birlashtiriladi: ikkita feature widget ichida, ikkita widget page ichida.

### 6.3. Istisno: entity'lar uchun `@x`

Entity'lar orasida haqiqiy domen bog'liqligi bo'lishi mumkin. Masalan, `collection` ichida `request`'lar bor. Buning uchun FSD maxsus cross-import API'ni beradi:

```text
entities/
├── request/
│   ├── @x/
│   │   └── collection.ts   ← faqat collection uchun ochilgan API
│   └── index.ts
└── collection/
```

```ts
// entities/collection/model/types.ts
import type { Request } from "@/entities/request/@x/collection";
```

Qoidalar:

- `@x` faqat `entities` qatlamida ishlatiladi.
- Fayl nomi kim import qilishini bildiradi (`@x/collection.ts`), shuning uchun bog'liqlik ko'rinib turadi.
- Imkon qadar kam ishlatiladi: ko'p `@x` entity chegaralari noto'g'ri chizilganini bildiradi.

## 7. DevFlow uchun asosiy arxitektura qoidalari

1. Har bir slice faqat o'z mas'uliyatiga tegishli kodni saqlaydi.
2. Biznesga tegishli logika `shared` qatlamiga joylashtirilmaydi.
3. `shared` faqat biznes domendan mustaqil kodlarni saqlaydi.
4. Entity biznes obyektini ifodalaydi, Feature esa foydalanuvchi harakatini bajaradi.
5. Kerak bo'lmagan qatlam yoki slice oldindan yaratilmaydi.
6. Yangi slice birinchi real implementatsiya bilan birga yaratiladi.
7. `processes` qatlami ishlatilmaydi, chunki u FSD'da deprecated qilingan.

---

**Architecture principle:**

> Entities describe what exists. Features describe what users can do.
