#!/usr/bin/env python3
"""
Script to build the web UI and copy it to the memalot package directory.
This should be run before packaging/installing memalot.
"""

import os
import shutil
import subprocess
import sys
from pathlib import Path


def main() -> int:
    """
    Builds the web UI and copies it to the package directory.

    Returns:
        Exit code (0 for success, non-zero for failure).
    """
    script_dir = Path(__file__).parent
    web_ui_dir = script_dir / "web_ui"
    build_dir = web_ui_dir / "build"
    target_dir = script_dir / "src" / "memalot" / "web_ui_build"

    print("Building Memalot web UI...")

    # Check if web_ui directory exists
    if not web_ui_dir.exists():
        print(f"Error: web_ui directory not found at {web_ui_dir}")
        return 1

    # Check if node_modules exists
    node_modules = web_ui_dir / "node_modules"
    if not node_modules.exists():
        print("Installing npm dependencies...")
        try:
            subprocess.run(
                ["npm", "install"],
                cwd=web_ui_dir,
                check=True,
                capture_output=True,
                text=True,
            )
        except subprocess.CalledProcessError as e:
            print(f"Error installing npm dependencies: {e.stderr}")
            return 1
        except FileNotFoundError:
            print("Error: npm not found. Please install Node.js and npm.")
            return 1

    # Build the React app
    print("Building React application...")
    try:
        subprocess.run(
            ["npm", "run", "build"],
            cwd=web_ui_dir,
            check=True,
            capture_output=True,
            text=True,
        )
    except subprocess.CalledProcessError as e:
        print(f"Error building React app: {e.stderr}")
        return 1
    except FileNotFoundError:
        print("Error: npm not found. Please install Node.js and npm.")
        return 1

    # Check if build was successful
    if not build_dir.exists():
        print(f"Error: Build directory not found at {build_dir}")
        return 1

    # Remove old target directory if it exists
    if target_dir.exists():
        print(f"Removing old build at {target_dir}...")
        shutil.rmtree(target_dir)

    # Copy build directory to package
    print(f"Copying build to {target_dir}...")
    shutil.copytree(build_dir, target_dir)

    print("✓ Web UI build complete!")
    print(f"  Static files copied to: {target_dir}")

    return 0


if __name__ == "__main__":
    sys.exit(main())

