# Responsive Product Page Implementation

## Overview

This project is a responsive product page developed using **vanilla HTML, CSS, and JavaScript**, based on the design specifications provided in the Figma file.

The goal of this assignment was to implement a **pixel-perfect UI**, ensure **responsive behavior across devices**, and implement interactive features such as a **sticky header** and **image carousel with zoom functionality**.

The page has been built with clean, semantic, and maintainable code while following modern web development best practices.

---

## Figma Reference

Design Source:
https://www.figma.com/design/DOv07H7C2tA5UrVLhmfwfW/Gushwork-Assignment

The implementation closely follows the layout, spacing, typography, and visual styles defined in the design.

---

## Technologies Used

* HTML5 (Semantic markup)
* CSS3 (Flexbox & Grid for layout)
* Vanilla JavaScript (for interactions)

No frameworks or external libraries were used as per the requirements.

---

## Project Structure

```
project-folder/
│
├── index.html        # Main HTML file
├── styles.css        # Stylesheet
├── script.js         # JavaScript functionality
│
└── assets/
    ├── images/       # Product and UI imagesI
```

---

## Implemented Features

### 1. Responsive Layout

The webpage is fully responsive and optimized for:

* Desktop
* Tablet
* Mobile devices

CSS **Flexbox and Grid layouts** were used to maintain proper alignment and structure across different screen sizes.

---

### 2. Sticky Header

A dynamic sticky header has been implemented with the following behavior:

* Appears when the user scrolls past the first fold
* Positioned above the navigation bar
* Disappears when scrolling back up
* Smooth transition and animation effects applied

This was implemented using **JavaScript scroll detection** and **CSS transitions**.

---

### 3. Image Carousel

An interactive image carousel was created for the product gallery.

Features include:

* Left and right navigation buttons
* Smooth sliding transitions
* Thumbnail navigation
* Responsive image scaling

The carousel functionality is handled entirely using **vanilla JavaScript**.

---

### 4. Image Zoom Feature

A hover-based image zoom feature was implemented.

Behavior:

* When hovering over the product image, a magnifier effect appears
* The zoom preview displays a magnified portion of the image
* The zoom area follows the cursor position
* The preview disappears when the mouse leaves the image

This feature improves product visualization and matches the behavior specified in the Figma design.

---

## Code Quality

The codebase follows modern web development standards:

* Semantic HTML5 structure
* Modular and readable CSS
* Well-commented JavaScript
* Separation of concerns
* Cross-browser compatible styles
* Performance-optimized assets

Accessibility considerations such as **alt attributes for images** and **ARIA labels for navigation controls** have also been included where applicable.

---

## How to Run the Project

1. Download or clone the project files.
2. Open the project folder.
3. Double-click **index.html** or open it in any modern browser.

No additional setup or dependencies are required.

---

## Browser Compatibility

The webpage has been tested on:

* Google Chrome
* Microsoft Edge
* Firefox
* Safari (basic compatibility)

---

## Notes

* All styling and functionality were implemented using **vanilla technologies only**, as required.
* The layout and interactions were built to closely match the **Figma design specifications**.
* Code comments have been added in key sections to explain the logic and functionality.

---