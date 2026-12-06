/* ==========================================================
   اللينكات والإعدادات — ده الملف الوحيد اللي محتاجة تعدّلي فيه
   Only edit the text between the quotes "" below.
   Leave "" empty and the matching button simply stays hidden.
   ========================================================== */
window.SITE_CONFIG = {

  /* ---- Google Drive: one link per brand (paste the folder link) ---- */
  driveLinks: {
    gazzar:    "https://docs.google.com/document/d/1PDx4Vtw4YF6XfduRwwS6nKZ6sPAC9nCeR-6uf4mx2jHlG0U/edit?usp=sharing",   // Al Gazzar Meats
    hok:       "https://docs.google.com/document/d/17-7uVcuUkO88iihZFIskIinyba6vGxNmIWVdF7b_MgA/edit?usp=sharing",   // HOK Limo
    aboushady: "https://docs.google.com/document/d/1UPUIfPBF-8hJkHQFQAry-qY1rFKHVN40rX0oNYJKFS4/edit?usp=sharing",   // Aboushady Collection
    finesse:   "https://docs.google.com/document/d/1c5QSKzdF6VUXOwI_dLKFMW0eEWq_UzPOFUOsGKCjV-c/edit?usp=sharing",   // Finesse (Hossam Eldaly)
    photokhana:"https://drive.google.com/file/d/1MBTf4xvAetGchQP5bxNgRccghoY6IBnQ",   // Photokhana
    asec:      "",   // 5asec Textile Expert
    global:    "https://docs.google.com/document/d/19OCvuMn34x0xdR0t3Pc76mVi1Jbif-6V4KUzzQ3_7OQ/edit?usp=sharing"    // Global Construction
  },

  /* ---- Optional: a picture of each content plan (leave "" to hide) ---- */
  planImages: {
    gazzar:    "",
    hok:       "",
    aboushady: "",
    finesse:   "assets/img/finesse-plan.webp",
    photokhana:""
  },


  /* ---- Videos: paste links, one { } line per video ----------------------
     Works with: Google Drive FILE links (set sharing to "Anyone with the link"),
     YouTube, Facebook, Instagram Reels, TikTok, or a direct .mp4 link.
     ratio is optional: "16/9" (default, horizontal) or "9/16" (vertical / reels).
     Example:
       presenter: [
         { title: "Vodafone ad", url: "https://youtu.be/XXXX" },
         { title: "Reel", url: "https://drive.google.com/file/d/XXXX/view", ratio: "9/16" }
       ]
     Leave a list empty [] and that section stays hidden.
     Camera Presenter and UGC are always shown; until they have a video they show "Video coming soon" slots. */
  videos: {
    presenter:  [
      { title: "BTC", url: "https://www.tiktok.com/@btc.egypt/video/7585253972110265607" },
      { url: "https://www.instagram.com/reel/DWG3s_TiFEV/" },
      { url: "https://www.instagram.com/reel/DYSANBUspXN/" },
      { url: "https://www.instagram.com/reel/Dgh3rKfD3F6/" }
    ],   // Camera Presenter
    ugc:        [     // UGC (vertical by default; add as many as you like)
      { url: "https://www.instagram.com/reel/DfchGuwArJI/" },
      { url: "https://www.instagram.com/reel/Df95d63AfFg/" },
      { url: "https://www.tiktok.com/@kkaaa_renn/video/7715813824464456967" }
    ],
    gazzar:     [],   // Al Gazzar Meats
    hok:        [],   // HOK Limo
    aboushady:  [],   // Aboushady Collection
    finesse:    [],   // Finesse (Hossam Eldaly)
    photokhana: [],   // Photokhana
    lessa:      []    // Graduation project
  },

  /* ---- Contact ---- */
  email: "carenashraf123@gmail.com",
  whatsapp: "201556668122",   // country code + number, digits only (no + or spaces)

  /* ---- Optional social links (leave "" to hide) ---- */
  social: {
    linkedin:  "",
    instagram: "",
    behance:   ""
  }
};
