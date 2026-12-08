# Lista Aleatória JS

A simple web app that generates random, non-repeating numbers in one or more lists. Built with vanilla JavaScript and designed to run directly in the browser.

> **Branch note:** This branch shares the same purpose as the main project, with reorganized code for cleaner structure and maintainability.

**Repository:** https://github.com/gustavoluizdutradossantos-ui/lista-aleatoria.js

## Features

- Generate numbers from `1` to a chosen maximum
- Choose how many numbers appear in each list
- Create multiple lists at once
- Prevent repeated numbers within each list
- View generated arrays
- Copy the result as JSON
- No dependencies or installation required

## How It Works

The app has three settings:

| Setting | Meaning |
|---|---|
| Maximum | Generates numbers from `1` through this value |
| Quantity | The number of values in each list |
| Repetitions | The number of lists generated |

Example: maximum `20`, quantity `5`, and repetitions `2` produce two arrays containing five unique random numbers from `1` to `20`.

## Technologies

- HTML5
- CSS3
- JavaScript
- Browser Clipboard API
- GitHub Pages

## Running the Project

### Option 1: Open locally

1. Clone or download the repository:

```bash
git clone https://github.com/gustavoluizdutradossantos-ui/lista-aleatoria.js.git
cd lista-aleatoria.js
```

2. Open `index.html` in your browser.

### Option 2: Use GitHub Pages

Open:

https://gustavoluizdutradossantos-ui.github.io/lista-aleatoria.js/

## Usage

1. Increase or decrease the **maximum**.
2. Set the **quantity** of numbers.
3. Set the **number of repetitions**.
4. Click **Finalizar**.
5. Review the generated array.
6. Click **Copie** to copy the JSON result.

The generation only works when the quantity is less than or equal to the maximum.

## Project Structure

```text
lista-aleatoria.js/
├── index.html
├── script.js
├── style.css
└── README.md
```

- `index.html` — page structure and controls
- `style.css` — layout and responsive styling
- `script.js` — number generation, DOM updates, and JSON clipboard operations
- `README.md` — project documentation

## Possible Improvements

- Improve input validation
- Refactor DOM selection using `querySelector`
- Add duplicate IDs or accessibility attributes
- Allow descending ranges
- Add unit tests
- Add a modern interface and visual preview
- Add keyboard controls and status messages

## Author

Created by [gustavoluizdutradossantos-ui](https://github.com/gustavoluizdutradossantos-ui) as a beginner JavaScript project.
