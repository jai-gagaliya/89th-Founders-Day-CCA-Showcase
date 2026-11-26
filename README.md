# Welham Boys' School — Interactive CCA Showcase & Parent Registration Platform

An official, responsive, editorial landing page created for **Welham Boys' School, Dehradun** for the **89th Founder's Day Exhibition & CCA Showcase**.

The platform is designed to be shared with parents via website links and physical QR codes placed on campus and invitations. It allows parents to explore the school's Co-Curricular Activities (CCAs), inspect individual motions, presentations, and live performance slots, curate their personalized visit itinerary, and proceed to register through official Google Forms.

---

## Architecture & Design Direction

- **Visual Inspiration**: Inspired by the tactile editorial aesthetic of *Wavelength* magazine.
- **Palette**: Warm cream/off-white background (`#f6f1e8`), deep espresso typography (`#1e1612`), burnished bronze accents (`#8c5e35`), and Welham heritage navy (`#0f223d`) and maroon (`#741d2f`).
- **Typography**:
  - Headings: `Playfair Display` (editorial serif with italic accents)
  - Body copy & UI: `Inter`
  - Metadata, timings, TICs, and badges: `DM Mono`
- **School Branding**: Official Welham Boys' School crest in the header and footer (`assets/images/welham-logo.png`).
- **Zero Heavy Dependencies**: Pure semantic HTML5, CSS3, and vanilla ES6 JavaScript.

---

## File Structure

```
89th Founder's Day - CCA Platform/
├── index.html                     # Semantic landing page & modal sheets
├── README.md                      # Administration and maintenance guide
└── assets/
    ├── css/
    │   └── styles.css             # Editorial styles, layout, and responsive queries
    ├── js/
    │   ├── config.js              # Google Forms endpoint & global settings
    │   ├── schedule-data.js       # CCA data, TICs, session definitions, and slots
    │   └── app.js                 # Interactive selection, filters, and modal logic
    └── images/
        └── welham-logo.png        # Official Welham Boys' School crest
```

---

## How to Configure

### 1. Google Forms Integration (`assets/js/config.js`)

When your official Google Form is ready, open [config.js](file:///Users/jaigagaliya/Desktop/89th%20Founder%27s%20Day%20-%20CCA%20Platform/assets/js/config.js) and update the `GOOGLE_FORM_URL`:

```javascript
const CONFIG = {
  // Replace with your live Google Forms URL:
  GOOGLE_FORM_URL: "https://docs.google.com/forms/d/e/YOUR_ACTUAL_FORM_ID/viewform",
  ...
};
```

### 2. Adding Confirmed School Sessions (`assets/js/schedule-data.js`)

The schedule data is strictly organized into the two mandated categories with exact Teacher-in-Charge (TIC) designations:

#### A. Discussions, Presentations & Quizzes
1. **English Debating** — Each individual motion (TIC: `RG/VA/KD`)
2. **Hindi Debating** — Each individual motion (TIC: `AL`)
3. **Business Club** — Each pitch, case study or mock company presentation (TIC: `SJ/DB`)
4. **Science Club** — Each topic presentation (TIC: `MW`)
5. **Quizzing Middle & Sr.** — Each individual topic quiz (TIC: `CS/RK`)

#### B. Performances & Live Experiences
6. **Dance** — Each performance slot (TIC: `JO/MV`)
7. **Music Factory** — Each performance or band set (TIC: `SO/SS`)
8. **Astronomy** — Each time slot for a specific celestial display (TIC: `RJ`)
9. **Vocal Music and Percussion** — Each time slot for which the teachers will play the instruments (TIC: `VN/PD`)
10. **Sitar** — Each time slot for student performances (TIC: `OC`)

#### How to Add Sessions:
Open [schedule-data.js](file:///Users/jaigagaliya/Desktop/89th%20Founder%27s%20Day%20-%20CCA%20Platform/assets/js/schedule-data.js) and simply populate the `sessions` array of any CCA:

```javascript
{
  id: "english-debating",
  name: "English Debating",
  ...
  sessions: [
    {
      id: "eng-deb-motion-1",
      title: "Motion: This House Believes Artificial Intelligence Will Redefine Creative Expression",
      sessionLabel: "Motion 1",
      startTime: "10:50 AM",
      endTime: "11:25 AM",
      venue: "Main Debating Hall / LR",
      tic: "RG/VA/KD",
      description: "Opening constructive speeches followed by floor rebuttals and adjudication."
    }
  ]
}
```

*Note: Whenever an activity's `sessions` array is empty and Demo Mode is disabled, the platform displays the official status: **"Session schedules will be announced shortly."***

---

## Interactive Features for Parents

1. **Category Filtering & Search**: Instant filtering between Discussions, Performances, or keyword searches across topics, venues, and TICs.
2. **Multi-Session Selection**: Click to select/deselect specific slots across different CCAs. Selections are preserved in local storage and across category tabs.
3. **Sticky Summary Bar**: Real-time counter and preview chips showing chosen sessions on mobile and desktop.
4. **Interactive Itinerary Sheet**:
   - Itemized schedule review.
   - 1-click **Copy Itinerary Summary** to paste into the Google Form.
   - Direct removal of individual sessions.
   - Proceed button connecting directly to Google Forms.
5. **Mobile-First Responsive Layout**: Optimized for phones accessing the page through campus QR codes.
