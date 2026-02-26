#!/usr/bin/env bash

# Safer setup script for Canary Drones
# - exits on error, treats unset vars as errors, and prints failing commands
set -euo pipefail
trap 'echo "❌ Error on line $LINENO. See output above for details."; exit 1' ERR

echo "🚀 Starting Canary Drones Setup..."
echo "====================================="

# Ensure common Homebrew locations are on PATH for non-login shells
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"

# Determine script directory and cd there so the script works when invoked from anywhere
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "📍 Running from $SCRIPT_DIR"

# Helper to check for command
require_cmd() {
    if ! command -v "$1" &> /dev/null; then
        echo "⚠️  Required command '$1' not found."
        return 1
    fi
    return 0
}

# 1. Ensure curl or wget exists (needed for Homebrew installer)
if ! require_cmd curl && ! require_cmd wget; then
    echo "❌ Please install 'curl' or 'wget' and re-run this script."
    exit 1
fi

# 2. Check/install Node.js and npm
if ! require_cmd node || ! require_cmd npm; then
    echo "⚠️  Node.js/npm not found."
    if [[ "${OSTYPE:-}" == darwin* ]]; then
        echo "🍎 macOS detected. Attempting to use Homebrew to install Node.js..."
        if ! require_cmd brew; then
            echo "🍺 Homebrew not found. Attempting to install Homebrew..."
            if command -v curl &> /dev/null; then
                /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
            else
                /bin/bash -c "$(wget -qO- https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
            fi
            export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
        fi
        echo "📦 Installing Node.js via Homebrew..."
        brew update || true
        brew install node
    else
        echo "❌ Automatic Node.js install not supported on this OS. Please install Node.js (https://nodejs.org/) and re-run."
        exit 1
    fi
fi

echo "✅ Node.js: $(node -v || echo 'unknown')"
echo "✅ npm: $(npm -v || echo 'unknown')"

# 3. Navigate to project directory: prefer the canary-drones subfolder
if [ -d "$SCRIPT_DIR/canary-drones" ]; then
    cd "$SCRIPT_DIR/canary-drones"
    echo "📂 Navigated to canary-drones directory."
elif [ -f "package.json" ] && grep -q '"name": "canary-drones"' "package.json"; then
    echo "📂 Already in the canary-drones directory."
else
    echo "❌ Could not find the canary-drones directory. Expected it at $SCRIPT_DIR/canary-drones"
    exit 1
fi

# 4. Install project dependencies
echo "📦 Installing project dependencies (this may take a few minutes)..."
if require_cmd npm; then
    npm install
else
    echo "❌ npm not available. Cannot install dependencies."
    exit 1
fi

# Ensure lightningcss native binary is present (some platforms need a rebuild)
echo "🔎 Verifying lightningcss native binary..."
if node -e "require('lightningcss')" >/dev/null 2>&1; then
    echo "✅ lightningcss loaded successfully"
else
    echo "🔧 lightningcss native binary missing or incompatible. Attempting to rebuild or reinstall..."
    npm rebuild lightningcss --update-binary || true
    npm i -D lightningcss@latest || true
    if node -e "require('lightningcss')" >/dev/null 2>&1; then
        echo "✅ lightningcss rebuilt/installed successfully"
    else
        echo "⚠️ lightningcss still failing to load. You may need to run the following manually depending on your platform:"
        echo "    npm rebuild lightningcss --update-binary"
        echo "    npm i -D lightningcss@latest"
        echo "Continuing — the dev server may still fail if lightningcss is required by your toolchain."
    fi
fi

# Check Tailwind's oxide native binding (common macOS optional-dep issue)
echo "🔎 Verifying @tailwindcss/oxide native binding..."
if node -e "require('@tailwindcss/oxide')" >/dev/null 2>&1; then
    echo "✅ @tailwindcss/oxide loaded successfully"
else
    echo "⚠️ @tailwindcss/oxide failed to load. Attempting recovery steps..."

    # If npm optional deps bug happened, recommended fix is to remove node_modules and package-lock
    if [ -d node_modules ] || [ -f package-lock.json ]; then
        echo "🧹 Removing node_modules and package-lock.json to work around npm optional-deps bug..."
        rm -rf node_modules package-lock.json
    fi

    echo "📦 Reinstalling dependencies..."
    npm install

    # On macOS, quarantined native modules can be blocked by Gatekeeper; remove quarantine attribute
    if [[ "${OSTYPE:-}" == darwin* ]] && command -v xattr &> /dev/null; then
        echo "🔐 Removing com.apple.quarantine from native modules (macOS)..."
        xattr -rc node_modules || true
    fi

    # Try rebuilding native binaries for oxide and lightningcss
    npm rebuild @tailwindcss/oxide --update-binary || true
    npm rebuild lightningcss --update-binary || true

    # Final check
    if node -e "require('@tailwindcss/oxide')" >/dev/null 2>&1; then
        echo "✅ @tailwindcss/oxide recovered successfully"
    else
        echo "❌ Recovery failed. Try running the following manually and re-running this script:" 
        echo "    rm -rf node_modules package-lock.json"
        echo "    npm install"
        echo "    xattr -rc node_modules  # macOS only"
        echo "    npm rebuild @tailwindcss/oxide --update-binary"
        echo "The dev server may still fail until the native binding is available and allowed by macOS." 
    fi
fi

# 5. Start the development server
echo "====================================="
echo "✨ Setup complete! Starting the development server..."
echo "🌐 The website will be available at http://localhost:3000"
echo "🛑 Press Ctrl+C to stop the server when you are done."
echo "====================================="

# Use exec to replace the shell with the dev server process
exec npm run dev
