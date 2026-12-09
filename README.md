# HyperBole_Markup_Language (HBML)

HTML but weird.

## Quick Start Guide

### 1. Install the VS Code Extension
1. Open VS Code's Extensions sidebar (`Cmd + Shift + X` on Mac or `Ctrl + Shift + X` on Windows/Linux).
2. Search for **`HyperBole_Markup_Language Interpreter`** and click **Install**.
3. *(Optional)* To enable the custom `.hbml` file icon, open the Command Palette (`Cmd/Ctrl + Shift + P`), select **`Preferences: File Icon Theme`**, and choose **`HBML File Icons`**.

### 2. Configure Live Server
Browsers only render `.html` files as webpages by default. If you use the **Live Server** extension in VS Code, add this to your `settings.json` so `.hbml` files render directly in the browser:

```json
"liveServer.settings.customMimeTypes": {
  ".hbml": "text/html"
}
```

### 3. Write Your First `.hbml` Page
1. Create a new file ending in `.hbml` (for example, `index.hbml`).
2. Type **`!`** and press **`Tab`** to generate the setup for HBML with the live interpreter linked to it.

### 4. Run It
Right-click your `.hbml` file and select **Open with Live Server** (or click **Go Live** in the bottom-right corner of VS Code).
