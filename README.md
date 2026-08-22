# Apex Printer Setup Website

A modern, responsive website for printer setup and configuration. Helps users select their printer brand and model, then provides setup guidance and driver download options.

## Overview

The **Apex** website is a printer setup assistant that guides users through the printer selection process and provides brand-specific setup instructions. The website features:

- **Brand selection** grid with HP, Canon, Epson, and Brother printers
- **Dedicated setup pages** for each printer brand
- **Driver request forms** for obtaining printer drivers
- **Responsive design** that works on mobile and desktop
- **Modern UI** with smooth animations and interactions

## Project Structure

```
apex/
├── index.html          # Main brand selection page
├── hp.html             # HP printer setup page
├── canon.html          # Canon printer setup page
├── epson.html          # Epson printer setup page
├── brother.html        # Brother printer setup page
├── error.html          # Error page for failed setups
├── buffer.html         # Loading/buffer page
├── styles/             # (Optional) CSS styles directory
└── README.md           # This file
```

## Available Pages

### 1. `index.html` - Brand Selection
The entry point where users select their printer brand. Features:
- Grid of 4 printer brand cards (HP, Canon, Epson, Brother)
- Clicking a brand redirects to its dedicated setup page
- "Select your printer" call-to-action

### 2. `hp.html` - HP Printer Setup
Full HP printer setup page with:
- Hero section with download button
- Setup benefits/features cards
- Download request panel/form
- Navigation bar with product categories

### 3. `canon.html` - Canon Printer Setup
Canon-specific setup page with:
- Red color theme matching Canon branding
- Similar structure to HP page
- Driver request functionality

### 4. `epson.html` - Epson Printer Setup
Epson-specific setup page with:
- Blue color theme matching Epson branding
- Features cards for setup benefits
- Driver request form

### 5. `brother.html` - Brother Printer Setup
Brother-specific setup page with:
- Purple/blue color theme
- Navigation with product categories (Mono Laser, Color Laser, Inkjet, Label)
- Driver request functionality

### 6. `buffer.html` - Loading Page
Temporary page shown during setup process:
- Spinner/loader animation
- Progress bar
- Features summary
- Redirects to `error.html` after 4.5 seconds

### 7. `error.html` - Setup Error Page
Error handling page for failed setups:
- Error code display (PRDRIVER278)
- Explanation of what went wrong
- Support contact information
- "Go Back" button to return to index

## Features

### Brand Selection
- 4 printer brands: HP, Canon, Epson, Brother
- Hover effects on brand cards
- Smooth page transitions

### Setup Benefits (on all pages)
- **Secure Setup**: Encrypted and safe connections
- **Quick Setup**: Get started in just a few minutes/steps
- **Expert Support**: 24/7 assistance available

### Download/Request Functionality
- Modal download panels on each brand page
- Forms collecting: name, phone number, printer model
- Redirects to buffer.html after submission
- Placeholder for actual driver download APIs

### Responsive Design
- Mobile-first approach
- Grid layouts adapt from 4 columns to 1 column
- Font sizes adjust based on viewport
- Hidden elements on small screens

### Navigation
- Back button functionality (`history.back()` or `index.html`)
- Product category navigation per brand
- Search functionality available

## Customization

### Adding New Printer Brands
1. Add a new brand card to `index.html` brands div
2. Create a new HTML page following the same structure
3. Add onclick handler in `index.html` script

### Changing Colors/Theme
Each brand has its own color scheme defined in CSS:
- **HP**: `--hp-blue: #0d9bd2`, hero blue `#07577e`
- **Canon**: `--canon-red: #df0707`, hero red `#980000`
- **Epson**: `--blue: #17538b`, hero `#032d54`
- **Brother**: `--nav-blue: #0b4a86`, hero `#022b55`

### Modifying Features
- Update the `.features` section in each page
- Add/remove feature cards in the grid
- Customize feature icons and text

### Adding/Removing Pages
- Add new HTML files following the established pattern
- Update `index.html` to link to new brands
- Update navigation scripts as needed

## Technical Details

### HTML Structure
- Semantic HTML5 elements
- Accessible ARIA labels where appropriate
- Proper meta viewport for responsive design
- Link tags for self-contained styling

### CSS Features
- CSS custom properties (variables) for theming
- CSS Grid for layout
- Flexbox for component layout
- Media queries for responsive breakpoints
- CSS animations and transitions
- `:root` variables for easy theming

### JavaScript
- `selectPrinter()` function in `index.html` for brand navigation
- `openDownloadPanel()` / `closeDownloadPanel()` for modals
- `submitDownload()` for form handling
- `goBack()` for navigation
- `searchProduct()` for search functionality
- SetTimeout redirects for buffer/error flows

## Browser Support
- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers (iOS Safari, Android Chrome)
- Responsive design ensures compatibility across screen sizes

## Development

### Local Development
1. Clone/download the repository
2. Open `index.html` in any modern browser
3. No build step required - pure HTML/CSS/JS

### Adding Functionality
- Connect to actual printer driver APIs
- Integrate with printer manufacturer websites
- Add real download links instead of placeholders
- Implement actual form submission handlers

## License
This project is open source. Feel free to use, modify, and distribute.

## Contact
For questions or support, please refer to the individual brand pages or contact the respective printer manufacturers.