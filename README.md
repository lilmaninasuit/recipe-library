# Recipeace

Mobilní aplikace pro Android, která slouží jako osobní knihovna receptů. Recepty lze přidávat, třídit podle kategorií, označovat jako oblíbené a vyhledávat nové inspirace přes veřejné REST API.

Závěrečný projekt do předmětu Programování mobilních aplikací (AP5PM)



## Funkce

* **Recepty:** seznam uložených receptů zobrazený jako karty, filtrování podle kategorie (bez ohledu na velikost písmen), označení oblíbených, mazání
* **Přidat:** formulář pro nový recept (název, kategorie, doba přípravy, ingredience, postup)
* **Oblíbené:** přehled receptů označených srdíčkem
* **Detail receptu:** zobrazení celého receptu
* **Objevit:** vyhledávání receptů přes REST API TheMealDB, včetně stavu načítání, prázdné odpovědi a chyby sítě
* **Perzistence:** recepty zůstávají uložené i po restartu aplikace
* **Vlastní ikona** aplikace a oranžové barevné téma



## Použité technologie

|Oblast|Technologie|
|-|-|
|Framework|Ionic 9 + Angular 22 (standalone komponenty, signals, `computed()`)|
|Nativní vrstva|Capacitor 8 (Android)|
|Ukládání dat|`@capacitor/preferences`|
|REST API|TheMealDB (https://www.themealdb.com) přes Angular `HttpClient`|
|Ikony|Ionicons, ikona aplikace generovaná nástrojem `@capacitor/assets`|
|Kvalita kódu|ESLint, Prettier, TypeScript|

## 

## Struktura projektu

* `src/app/models/` – datový model `Recipe`
* `src/app/services/` – `RecipeService` (stav pomocí signals, ukládání přes Preferences), `MealDbService` (komunikace s API)
* `src/app/tab1`, `tab2`, `tab3` – Recepty, Přidat, Oblíbené
* `src/app/recipe-detail/` – detail receptu (cesta `recipe/:id`)
* `src/app/discover/` – hledání receptů přes REST API
* `src/theme/variables.scss` – barevné téma
* `android/` – nativní Android projekt (Capacitor)



## Požadavky

* Node.js 22 nebo novější (vyvíjeno na Node 26) a npm
* Git
* Ionic CLI (`npm install -g @ionic/cli`)
* Pro sestavení APK: Android Studio (vyvíjeno na verzi Rabbit 2 Patch 3) s Android SDK. Pokud Android Studio nabídne JDK 25, zvol JDK 21; Gradle použitý v projektu s JDK 25 nefunguje.



## Instalace a spuštění v prohlížeči



```
git clone https://github.com/lilmaninasuit/recipe-library
cd recipe-library
npm install
ionic serve
```



## Sestavení Android aplikace a APK

1. Sestavení webové části do složky `www/`:

```
   ionic build
   ```

2. Zkopírování webu a pluginů do nativního projektu:

```
   npx cap sync android
   ```

3. Otevření projektu v Android Studiu:

```
   npx cap open android
   ```

4. Po dokončení synchronizace Gradlu: *Build → Build Bundle(s) / APK(s) → Build APK(s)*.
5. Výsledný soubor je `android/app/build/outputs/apk/debug/app-debug.apk`.

Spuštění v emulátoru: v Android Studiu zvolit zařízení a kliknout na Run.

Ikony aplikace se generují ze zdrojových obrázků ve složce `assets/` příkazem `npx capacitor-assets generate --android`.



## Kontrola kvality

```
npm run lint
ionic build
```



## Testování

Aplikace byla ručně otestována v emulátoru Android Studia (Medium Phone, API 37):

- přidání, mazání a označení oblíbených receptů
- filtrování podle kategorie
- zachování dat po úplném restartu aplikace
- vyhledávání přes REST API včetně chování bez sítě (režim v letadle)
- tlačítko Zpět a otočení displeje

## Rozdělení práce

Projekt jsem zpracovával samostatně: **Daniel Slíva**. Návrh, implementaci, testování v emulátoru, sestavení APK a dokumentaci jsem zpracoval já. Průběh práce je vidět v historii commitů.

## Odevzdání

* Zdrojový kód a historie: tento repozitář
* Instalační soubor: `app-debug.apk` (odevzdáno v Moodle)

