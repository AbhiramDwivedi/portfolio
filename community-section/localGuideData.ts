export interface LocalGuideStat {
  label: string;
  value: string;
  detail: string;
}

export interface LocalGuideHighlight {
  title: string;
  type: "Photo" | "Review";
  milestone: string;
  dateLabel: string;
  note: string;
}

export const LOCAL_GUIDE_PROFILE = {
  badge: "Level 6 Local Guide",
  points: "3,886 pts",
  profileUrl: "https://www.google.com/maps/contrib/114615163465618761728/",
  photosUrl: "https://www.google.com/maps/contrib/114615163465618761728/photos",
  reviewsUrl: "https://www.google.com/maps/contrib/114615163465618761728/reviews",
  philosophyTitle: "Candid, practical, and balanced.",
  philosophyBody:
    "Contributing back to the community by sharing the details the next visitor actually needs—celebrating standout flavors, atmosphere, and thoughtful touches alongside honest, constructive notes on portions, pacing, and what could be better.",
  principles: [
    {
      title: "Highlight what stands out",
      description:
        "Calling out genuine craft—memorable flavors, inviting ambience, light instrumental touches, or scenic stops worth a detour.",
    },
    {
      title: "Stay candid & constructive",
      description:
        "Sharing practical expectations on portion sizes, service pacing, and avoidable friction so others can plan with confidence.",
    },
    {
      title: "Answer local questions",
      description:
        "Stepping in on quick community Q&A—76 answers in 2025 alone—so travelers and neighbors get straightforward, firsthand info.",
    },
  ],
  stats: [
    {
      label: "Photo Views",
      value: "2.5M+",
      detail: "Cumulative views across public photography",
    },
    {
      label: "Review Views",
      value: "80,000+",
      detail: "Verified Google Maps milestone (Mar 2026)",
    },
    {
      label: "Top Photo",
      value: "1.9M+",
      detail: "The Mall in Columbia (Sep 2025 milestone)",
    },
    {
      label: "Local Guide",
      value: "Level 6",
      detail: "3,886 points earned (Oct 2026 update)",
    },
  ] satisfies LocalGuideStat[],
  highlights: [
    {
      title: "The Mall in Columbia",
      type: "Photo",
      milestone: "1.9M+ views",
      dateLabel: "Sep 2025 milestone",
      note: "Single photo milestone helping visitors preview the space.",
    },
    {
      title: "Shilton Royal",
      type: "Photo",
      milestone: "20,000+ views",
      dateLabel: "Nov 2026 milestone",
      note: "Long-tail travel photo continuing to guide travelers.",
    },
    {
      title: "New Yorker Pizza",
      type: "Review",
      milestone: "5,000+ views",
      dateLabel: "Apr 2026 milestone",
      note: "Balanced take pairing praise for the pizza with practical ordering notes.",
    },
    {
      title: "Hotel Shilton Mussoorie",
      type: "Photo",
      milestone: "4,000+ views",
      dateLabel: "Sep 2025 milestone",
      note: "Scenic destination photography from northern India.",
    },
    {
      title: "Truptee Veg Restaurant",
      type: "Review",
      milestone: "500+ views",
      dateLabel: "Sep 2026 milestone",
      note: "Detailed feedback covering flavors, classical ambience, portions, and pacing.",
    },
    {
      title: "Sully Historic Site",
      type: "Photo",
      milestone: "500+ views",
      dateLabel: "Sep 2025 milestone",
      note: "Local Northern Virginia heritage site photography.",
    },
  ] satisfies LocalGuideHighlight[],
  recentSnapshot: "82 contributions in 2025 (76 answers) · 6,870 new views in Sep 2026",
};
