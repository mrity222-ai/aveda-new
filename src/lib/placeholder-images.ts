export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

const data = {
  "placeholderImages": [
    {
      "id": "hero-background",
      "description": "Abstract digital network background",
      "imageUrl": "/img/v.jpg",
      "imageHint": "digital network"
    },
    {
      "id": "about-us-image",
      "description": "A modern office environment with a team collaborating.",
      "imageUrl": "https://images.unsplash.com/photo-1566140967404-b8b3932483f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHx0ZWFtJTIwY29sbGFib3JhdGlvbnxlbnwwfHx8fDE3NzAyNjU5NDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "team collaboration"
    },
    {
      "id": "blog-tech-trends",
      "description": "An abstract image representing technology trends.",
      "imageUrl": "/ins/clean_minimalist_software_dashboard_interface_on_a_sleek.png",
      "imageHint": "tech trends"
    },
    {
      "id": "blog-ai-business",
      "description": "An image of a robot and a human shaking hands.",
      "imageUrl": "/ins/sleek_modern_manufacturing_facility_with_advanced_robotics_clean_white_floors.png",
      "imageHint": "ai business"
    },
    {
      "id": "blog-marketing-strategies",
      "description": "A chessboard with pieces, symbolizing strategy.",
      "imageUrl": "/ins/luxury_corporate_office_skyscraper_interior_with_glass_w.png",
      "imageHint": "marketing strategy"
    },
    {
      "id": "blog-case-studies",
      "description": "A magnifying glass over a document.",
      "imageUrl": "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxjYXNlJTIwc3R1ZHl8ZW58MHx8fHwxNzcwMjc1MzUwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "case study"
    },
    {
      "id": "blog-company-updates",
      "description": "A modern office building.",
      "imageUrl": "https://images.unsplash.com/photo-1600531529272-023c4b821f14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxvZmZpY2UlMjBidWlsZGluZ3xlbnwwfHx8fDE3NzAyMjk1MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "office building"
    },
    {
      "id": "blog-brain-city",
      "description": "A glowing red 3D brain-city hybrid illustration",
      "imageUrl": "/ins/clean_minimalist_software_dashboard_interface_on_a_sleek.png",
      "imageHint": "brain city"
    },
    {
      "id": "service-web-dev",
      "description": "A dark-themed image of a developer coding.",
      "imageUrl": "/ser/1.png",
      "imageHint": "developer code"
    },
    {
      "id": "service-web-dev-detail",
      "description": "A dark-themed image showing a web development dashboard or code.",
      "imageUrl": "https://images.unsplash.com/photo-1587620962725-abab7fe55159?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHx3ZWIlMjBkZXZlbG9wbWVudCUyMGRhc2hib2FyZCUyMGRhcmt8ZW58MHx8fHwxNzc0MDIwMzM4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "web dashboard"
    },
    {
      "id": "service-app-dev",
      "description": "A dark-themed image showing a mobile app interface.",
      "imageUrl": "/ser/2.png",
      "imageHint": "mobile app"
    },
    {
      "id": "service-ui-ux",
      "description": "A dark-themed image of UI/UX wireframes.",
      "imageUrl": "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHx1aSUyMHdpcmVmcmFtZSUyMGRhcmt8ZW58MHx8fHwxNzcwMjc2MDAwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "ui wireframe"
    },
    {
      "id": "service-digital-marketing",
      "description": "A dark-themed image of marketing analytics graphs.",
      "imageUrl": "https://images.unsplash.com/photo-1543286386-713bdd548da4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxtYXJrZXRpbmclMjBhbmFseXRpY3MlMjBkYXJrfGVufDB8fHx8MTc3MDI3NjAwMHww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "marketing analytics"
    },
    {
      "id": "service-seo",
      "description": "A dark-themed image of a data graph.",
      "imageUrl": "https://images.unsplash.com/photo-1551288049-bebda4e28f81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxkYXRhJTIwZ3JhcGglMjBkYXJrfGVufDB8fHx8MTc3MDI3NjAwMHww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "data graph"
    },
    {
      "id": "service-ai",
      "description": "A dark abstract image representing AI.",
      "imageUrl": "https://images.unsplash.com/photo-1696253914523-488f5f97b090?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxhaSUyMGFic3RyYWN0JTIwZGFya3xlbnwwfHx8fDE3NzAyNzYwMDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "ai abstract"
    },
    {
      "id": "service-political",
      "description": "A dark-themed image of a political data map.",
      "imageUrl": "/ins/d.jpg",
      "imageHint": "political data"
    },
    {
      "id": "cert-iso",
      "description": "ISO 27001 Certified Badge",
      "imageUrl": "/ca/2.png",
      "imageHint": "ISO badge"
    },
    {
      "id": "cert-soc2",
      "description": "SOC 2 Compliant Badge",
      "imageUrl": "https://images.unsplash.com/photo-1557853103-64da9252458c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxzZWN1cml0eSUyMGJhZGdlfGVufDB8fHx8MTc3NDUxMTQ4NHww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "security badge"
    },
    {
      "id": "cert-gcp",
      "description": "Google Cloud Partner Badge",
      "imageUrl": "https://images.unsplash.com/photo-1612873346068-1d4b76372235?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxHb29nbGUlMjBDbG91ZHxlbnwwfHx8fDE3NzAyNzk4MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "Google Cloud"
    },
    {
      "id": "cert-aws",
      "description": "AWS Certified Badge",
      "imageUrl": "https://images.unsplash.com/photo-1629858319321-c373570698a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxhd3N8ZW58MHx8fHwxNzc0NTExNTIxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "aws logo"
    },
    {
      "id": "cert-msft",
      "description": "Microsoft Partner Badge",
      "imageUrl": "https://images.unsplash.com/photo-1633113215792-b50572729907?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8TWljcm9zb2Z0JTIwcGFydG5lcnxlbnwwfHx8fDE3NzAyNzk4MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "Microsoft partner"
    },
    {
      "id": "service-digital-marketing-detail",
      "description": "A dark-themed image of marketing analytics dashboard.",
      "imageUrl": "https://images.unsplash.com/photo-1551288049-bebda4e28f81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxtYXJrZXRpbmclMjBhbmFseXRpY3MlMjBkYXNoYm9hcmR8ZW58MHx8fHwxNzcyMjgyMjA1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "marketing dashboard"
    },
    {
      "id": "testimonial-1",
      "description": "Avatar of a satisfied client",
      "imageUrl": "https://images.unsplash.com/photo-1750535135451-7c20e24b60c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzcwMjY0NTM2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "person avatar"
    },
    {
      "id": "testimonial-2",
      "description": "Avatar of another satisfied client",
      "imageUrl": "https://images.unsplash.com/photo-1750535135451-7c20e24b60c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzcwMjY0NTM2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "person avatar"
    },
    {
      "id": "testimonial-3",
      "description": "Avatar of a third satisfied client",
      "imageUrl": "https://images.unsplash.com/photo-1641288883869-c463bc6c2a58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzcwMzY0MjQ3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "person avatar"
    },
    {
      "id": "service-seo-hero",
      "description": "Abstract background with map pins and location grids",
      "imageUrl": "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxsb2NhdGlvbiUyMHBpbnMlMjBhYnN0cmFjdHxlbnwwfHx8fDE3NzIyODIyMDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "location pins"
    },
    {
      "id": "service-seo-map",
      "description": "A visualization of a map with data points",
      "imageUrl": "https://images.unsplash.com/photo-1604357209793-f5d628658f3c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxtYXAlMjB2aXN1YWxpemF0aW9ufGVufDB8fHx8MTc3MjI4MjIwNXww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "map visualization"
    },
    {
      "id": "service-app-dev-hero",
      "description": "Abstract background of floating mobile app UI mockups",
      "imageUrl": "https://images.unsplash.com/photo-1581287053822-fd7bf4f4bf3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxtb2JpbGUlMjBhcHAlMjBtb2NrdXBzfGVufDB8fHx8MTc3NDAzMjU3Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "mobile app mockups"
    },
    {
      "id": "service-political-hero",
      "description": "A dark, strategic map of a country with glowing data points, representing election data.",
      "imageUrl": "https://images.unsplash.com/photo-1639737496154-7729f2c0df3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxwb2xpdGljYWwlMjBkYXRhJTIwbWFwJTIwZGFya3xlbnwwfHx8fDE3NzAyNzYwMDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "political map data"
    },
    {
      "id": "service-political-dashboard",
      "description": "A sophisticated AI dashboard showing voter analytics, sentiment graphs, and heatmaps.",
      "imageUrl": "/pot/pan.png",
      "imageHint": "analytics dashboard"
    },
    {
      "id": "cert-msme",
      "description": "MSME Registered logo",
      "imageUrl": "/ca/1.png",
      "imageHint": "msme logo"
    },
    {
      "id": "cert-startup-india",
      "description": "Startup India logo",
      "imageUrl": "/ca/3.png",
      "imageHint": "startup india logo"
    },
    {
      "id": "cert-made-in-india",
      "description": "Made in India logo",
      "imageUrl": "/ca/4.jpg",
      "imageHint": "made in india logo"
    },
    {
      "id": "cert-digital-india",
      "description": "Digital India logo",
      "imageUrl": "/ca/6.png",
      "imageHint": "digital india logo"
    },
    {
      "id": "p-ada-chikankari",
      "description": "A luxury white dress on a mannequin with a red glow.",
      "imageUrl": "/pot/docter.png",
      "imageHint": "luxury white dress"
    },
    {
      "id": "p-ai-sales-crm",
      "description": "A dark dashboard with glowing red sales charts.",
      "imageUrl": "/pot/saas.png",
      "imageHint": "glowing red charts"
    },
    {
      "id": "p-rozana",
      "description": "A bustling rural Indian marketplace.",
      "imageUrl": "/pot/food.png",
      "imageHint": "rural indian market"
    },
    {
      "id": "p-yalla-drive",
      "description": "A scenic mountain road at sunset.",
      "imageUrl": "/pot/school.png",
      "imageHint": "scenic mountain road"
    },
    {
      "id": "p-gramik-connect",
      "description": "A digital POS overlay on a green agricultural field.",
      "imageUrl": "/pot/yoga1.png",
      "imageHint": "digital POS agriculture"
    },
    {
      "id": "p-b2b-seo",
      "description": "A 300% growth chart in neon red.",
      "imageUrl": "/pot/websit.png",
      "imageHint": "300% growth chart"
    },
    {
      "id": "p-health-tech",
      "description": "A glowing red shield icon with digital nodes.",
      "imageUrl": "/pot/h2.png",
      "imageHint": "glowing red shield"
    },
    {
      "id": "p-political-dashboard",
      "description": "A political data dashboard with red highlights.",
      "imageUrl": "/pot/poli.png",
      "imageHint": "political data dashboard"
    },
    {
      "id": "p-ed-tech",
      "description": "An online learning platform UI.",
      "imageUrl": "/pot/ed.png",
      "imageHint": "online learning platform"
    },
    {
      "id": "p-corporate-website",
      "description": "A modern corporate finance website.",
      "imageUrl": "/pot/ca.png",
      "imageHint": "modern finance website"
    },
    {
      "id": "p-yoga-app",
      "description": "A serene yoga pose.",
      "imageUrl": "/pot/yoga.png",
      "imageHint": "serene yoga"
    },
    {
      "id": "p-enterprise-erp",
      "description": "A bespoke ERP system to streamline operations for a large manufacturing client.",
      "imageUrl": "/pot/erp.png",
      "imageHint": "factory automation dashboard"
    },
    {
      "id": "p-ai-chatbot",
      "description": "A futuristic chat interface.",
      "imageUrl": "/pot/ai.png",
      "imageHint": "futuristic chat interface"
    },
    {
      "id": "p-pm-saas",
      "description": "A project management dashboard.",
      "imageUrl": "/pot/sa.png",
      "imageHint": "project management dashboard"
    },
    {
      "id": "p-cloud-migration",
      "description": "An abstract visualization of cloud data.",
      "imageUrl": "/pot/cloud.png",
      "imageHint": "abstract cloud data"
    },
    {
      "id": "service-ui-ux-detail",
      "description": "A 3D composition of floating UI/UX wireframes with colorful gradients.",
      "imageUrl": "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxVSSUyMFVYJTIwZGVzaWduJTIwZGFzaGJvYXJkfGVufDB8fHx8MTc3NDY0MzE1NHww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "UI UX design"
    },
    {
      "id": "futuristic-seo-dashboard",
      "description": "Futuristic local SEO dashboard with a holographic city map",
      "imageUrl": "https://images.unsplash.com/photo-1642427749670-f20e2e76f8c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwb2xpdGljYWwlMjBhbmFseXRpY3MlMjBkYXNoYm9hcmR8ZW58MHx8fHwxNzc0NDk0MDU2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "futuristic dashboard"
    },
    {
      "id": "leader-raj",
      "description": "Professional corporate portrait of Raj Mani Yadav",
      "imageUrl": "/img/raj.png",
      "imageHint": "male corporate portrait"
    },
    {
      "id": "leader-vinod",
      "description": "Professional corporate portrait of Vinod Kumar",
      "imageUrl": "https://images.unsplash.com/photo-1672825523661-80df832c6a1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxtYWxlJTIwY29ycG9yYXRlJTIwcG9ydHJhaXR8ZW58MHx8fHwxNzcwNTMzMDkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "male corporate portrait"
    },
    {
      "id": "leader-deepak",
      "description": "Professional corporate portrait of Deepak Yadav",
      "imageUrl": "/img/deep.png",
      "imageHint": "male corporate portrait"
    },
    {
      "id": "video-thumb-1",
      "description": "A video about AI in modern business",
      "imageUrl": "https://images.unsplash.com/photo-1706466614967-f4f14a3d9d08?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxBSSUyMGJ1c2luZXNzfGVufDB8fHx8MTc3MDU2OTgzOXww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "AI business"
    },
    {
      "id": "video-thumb-2",
      "description": "A video showcasing digital marketing success",
      "imageUrl": "https://images.unsplash.com/photo-1621256326941-98d9e045e2ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxtYXJrZXRpbmclMjBzdWNjZXNzfGVufDB8fHx8MTc3MDU2OTgzOXww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "marketing success"
    },
    {
      "id": "video-thumb-3",
      "description": "A video on political campaign intelligence",
      "imageUrl": "https://images.unsplash.com/photo-1604948501466-4e9c339b9c24?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwb2xpdGljYWwlMjBpbnRlbGxpZ2VuY2V8ZW58MHx8fHwxNzcwNTY5ODM5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "political intelligence"
    },
    {
      "id": "political-visual-1",
      "description": "Digital War Room",
      "imageUrl": "https://images.unsplash.com/photo-1560264280-9243f79e2948?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxwb2xpdGljYWwlMjB3YXJyb29tfGVufDB8fHx8MTc3NDY0MzE1NHww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "political warroom"
    },
    {
      "id": "political-visual-2",
      "description": "Voter Analytics",
      "imageUrl": "https://images.unsplash.com/photo-1642427749670-f20e2e76f8c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx2b3RlciUyMGFuYWx5dGljc3xlbnwwfHx8fDE3NzQ2NDMxNTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "voter analytics"
    },
    {
      "id": "political-visual-3",
      "description": "Campaign Outreach",
      "imageUrl": "https://images.unsplash.com/photo-1541872322800-8d2a3e336a53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxwb2xpdGljYWwlMjByYWxseXxlbnwwfHx8fDE3NzQ2NDMxNTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "political rally"
    },
    {
      "id": "ai-sales-crm-new",
      "description": "AI-Powered Sales Dashboard with glowing red charts",
      "imageUrl": "https://images.unsplash.com/photo-1510709579175-fbbc0ed73037?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxnbG93aW5nJTIwcmVkJTIwY2hhcnRzfGVufDB8fHx8MTc3MTA5NjM2OXww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "glowing red charts"
    },
    {
      "id": "political-dashboard-new",
      "description": "Political Intelligence Platform dashboard",
      "imageUrl": "https://images.unsplash.com/photo-1686061592689-312bbfb5c055?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxwb2xpdGljYWwlMjBkYXRhJTIwZGFzaGJvYXJkfGVufDB8fHx8MTc3MTA5NjM2OXww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "political data dashboard"
    },
    {
      "id": "ai-chatbot-new",
      "description": "Futuristic AI Chatbot Interface",
      "imageUrl": "https://images.unsplash.com/photo-1675865254433-6ba341f0f00b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxmdXR1cmlzdGljJTIwY2hhdCUyMGludGVyZmFjZXxlbnwwfHx8fDE3NzEwOTYzNzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "futuristic chat interface"
    },
    {
      "id": "futuristic-dashboard-new",
      "description": "Advanced SEO Analytics on a futuristic dashboard",
      "imageUrl": "https://images.unsplash.com/photo-1653933686802-86d21b59b03b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxmdXR1cmlzdGljJTIwZGFzaGJvYXJkfGVufDB8fHx8MTc3MTA3NzkxMnww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "futuristic dashboard"
    }
  ]
};

export const PlaceHolderImages: ImagePlaceholder[] = data.placeholderImages;
