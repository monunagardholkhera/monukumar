
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. CONFIGURATION DATA (Yaha Change Karein) ---
    const headerConfig = {
        logo: "Image/nainsoftechlogo.png", 
        logoAlt: "Nain Softech Logo",
        callBtn: {
            text: "Call Now",
            number: "+918094063118",
            icon: "fa-solid fa-phone"
        }
    };

    // --- 2. MENU DATA STRUCTURE ---
    const menuItems = [
        { type: "link", title: "Home", url: "index.html" },
        { type: "link", title: "About", url: "about.html" },
        
        // --- SERVICES MEGA MENU ---
        {
            type: "megamenu",
            title: "Services",
            url: "#",
            columns: [
                // Column 1
                {
                    sections: [
                        {
                            title: "Google Promotion",
                            links: [
                                { text: "Google Ads", icon: "fab fa-google", url: "googleads.html" },
                                { text: "GMB Management", icon: "fas fa-map-marker-alt", url: "gmbmanagement.html" },
                                { text: "SEO Services", icon: "fas fa-search-dollar", url: "seo.html" }
                            ]
                        },
                        {
                            title: "Web Development",
                            extraClass: "mt-3",
                            links: [
                                { text: "PHP / Codeigniter", icon: "fab fa-php", url: "php-con.html" },
                                { text: "React Js / Node Js", icon: "fab fa-react", url: "react-node.html" },
                                { text: "Angular / Python", icon: "fab fa-python", url: "an-py.html" },
                                { text: "Laravel", icon: "fab fa-laravel", url: "lar.html" }
                            ]
                        }
                    ]
                },
                // Column 2
                {
                    sections: [
                        {
                            title: "Digital Marketing",
                            links: [
                                { text: "Social Media Marketing", icon: "fas fa-share-alt", url: "social.html" },
                                { text: "LinkedIn Marketing", icon: "fab fa-linkedin", url: "link.html" },
                                { text: "YouTube Marketing", icon: "fab fa-youtube", url: "you.html" },
                                { text: "Video Marketing", icon: "fas fa-video", url: "vid.html" },
                                { text: "SMO / PPC", icon: "fas fa-chart-line", url: "sm-pp.html" }
                            ]
                        },
                        {
                            title: "Designs",
                            extraClass: "mt-3",
                            links: [
                                { text: "UI/UX Design", icon: "fas fa-pencil-ruler", url: "ui-ux.html" },
                                { text: "Responsive Web Design", icon: "fas fa-mobile-alt", url: "resp.html" },
                                { text: "App Design", icon: "fas fa-paint-brush", url: "app.html" },
                                { text: "Graphic Design", icon: "fas fa-image", url: "grap.html" }
                            ]
                        }
                    ]
                },
                // Column 3
                {
                    sections: [
                        {
                            title: "Mobile App",
                            links: [
                                { text: "Android Native", icon: "fab fa-android", url: "and.html" },
                                { text: "iOS / iPad", icon: "fab fa-apple", url: "io-ip.html" }
                            ]
                        },
                        {
                            title: "CMS",
                            extraClass: "mt-3",
                            links: [
                                { text: "Wordpress", icon: "fab fa-wordpress", url: "word.html" },
                                { text: "Magento", icon: "fab fa-magento", url: "magento.html" },
                                { text: "Shopify / Drupal", icon: "fab fa-shopify", url: "sho-dur.html" }
                            ]
                        },
                        {
                            title: "Hybrid App",
                            extraClass: "mt-3",
                            links: [
                                { text: "Flutter", icon: "fas fa-layer-group", url: "flutter.html" },
                                { text: "React Native", icon: "fab fa-react", url: "react.html" },
                                { text: "Xamarin", icon: "fas fa-code-branch", url: "xmar.html" }
                            ]
                        }
                    ]
                },
                // Column 4 (Special Feature Card)
                {
                    isFeatureCard: true,
                    title: "Nain Softech",
                    logo: "Image/nainsoftechlogo.png",
                    desc: "Health Care Digital Marketing Company in Jaipur - SEO | Google Ads | SMO | Website Development",
                    btnText: "Call Now",
                    btnUrl: "tel:+918094063118"
                }
            ]
        },

        // --- PACKAGES DROPDOWN ---
        {
            type: "dropdown",
            title: "Packages",
            url: "#",
            items: [
                { text: "SEO Packages", url: "seopackage.html" },
                { text: "SMO Packages", url: "smo.html" },
                { text: "PPC Packages", url: "ppc.html" },
                { text: "Website Packages", url: "web.html" }
            ]
        },

        { type: "link", title: "Whatsapp API", url: "#" },
        { type: "link", title: "Career", url: "career.html" },
        // { type: "link", title: "Google Reviews", url: "review.html" },
        { type: "link", title: "Portfolio", url: "portfolio.html" },
        { type: "link", title: "Contact", url: "contact.html" }
    ];

    // --- 3. RENDERING LOGIC (Automatic Generation) ---

    function renderHeader() {
        const container = document.getElementById('dynamic-header-container');
        
        let navHTML = `
        <nav class="navbar navbar-expand-lg fixed-top bg-white shadow-sm">
            <div class="container-fluid px-lg-5">
                
                <a class="navbar-brand" href="index.html">
                    <img src="${headerConfig.logo}" alt="${headerConfig.logoAlt}" class="navbar-logo-img">
                </a>

                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#main_nav">
                    <span class="navbar-toggler-icon"></span>
                </button>

                <div class="collapse navbar-collapse" id="main_nav">
                    <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
                        ${menuItems.map(item => generateMenuItem(item)).join('')}
                    </ul>

                    <div class="d-none d-lg-block ms-3">
                        <a class="btn btn-call" href="tel:${headerConfig.callBtn.number}">
                           <i class="${headerConfig.callBtn.icon} me-2"></i> ${headerConfig.callBtn.text}
                        </a>
                    </div>
                </div>
            </div>
        </nav>`;

        container.innerHTML = navHTML;
    }

    // Helper: Generate Individual Menu Items
    function generateMenuItem(item) {
        // 1. Simple Link
        if (item.type === "link") {
            return `<li class="nav-item"><a class="nav-link" href="${item.url}">${item.title}</a></li>`;
        }

        // 2. Standard Dropdown
        if (item.type === "dropdown") {
            const dropdownItems = item.items.map(subItem => 
                `<li><a class="dropdown-item" href="${subItem.url}">${subItem.text}</a></li>`
            ).join('');

            return `
            <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle" href="${item.url}" data-bs-toggle="dropdown">${item.title}</a>
                <ul class="dropdown-menu">
                    ${dropdownItems}
                </ul>
            </li>`;
        }

        // 3. Mega Menu (Complex)
        if (item.type === "megamenu") {
            const columnsHTML = item.columns.map(col => {
                
                // Case A: Feature Card (Last Column)
                if (col.isFeatureCard) {
                    return `
                    <div class="col-lg-3 d-none d-lg-block">
                        <div class="megamenu-feature-card text-center p-3">
                            <h6 class="megamenu-title text-center mb-3" style="border:none;">${col.title}</h6>
                            <div class="feature-img-box mb-3">
                                <img class="img-fluid" src="${col.logo}" alt="Feature">
                            </div>
                            <p class="small text-muted mb-3">${col.desc}</p>
                            <a class="btn btn-outline-primary btn-sm w-100" href="${col.btnUrl}">${col.btnText}</a>
                        </div> 
                    </div>`;
                }

                // Case B: Standard Link Sections
                const sectionsHTML = col.sections.map(section => {
                    const linksHTML = section.links.map(link => 
                        `<li><a href="${link.url}"><i class="${link.icon}"></i> ${link.text}</a></li>`
                    ).join('');

                    return `
                    <h6 class="megamenu-title ${section.extraClass || ''}">${section.title}</h6>
                    <ul class="megamenu-list">
                        ${linksHTML}
                    </ul>`;
                }).join('');

                return `<div class="col-lg-3 col-md-6">${sectionsHTML}</div>`;
            }).join('');

            return `
            <li class="nav-item dropdown has-megamenu">
                <a class="nav-link dropdown-toggle" href="${item.url}" data-bs-toggle="dropdown">${item.title}</a>
                <div class="dropdown-menu megamenu shadow">
                    <div class="container">
                        <div class="row g-3">
                            ${columnsHTML}
                        </div>
                    </div>
                </div>
            </li>`;
        }
        return '';
    }

    // Run the function
    renderHeader();
});




document.addEventListener('DOMContentLoaded', () => {

    // --- 1. FOOTER CONFIGURATION DATA (Yaha Change Karein) ---
    const footerData = {
        brand: {
            logo: "Image/nainsoftechlogo.png",
            alt: "Nain Softech",
            description: "Empowering your business with next-gen digital solutions. We combine creativity with technology to deliver results.",
            socials: [
                { icon: "fab fa-facebook-f", url: "https://www.facebook.com/nainsoftech1/" },
                { icon: "fab fa-instagram", url: "www.instagram.com/nainsoftech/" },
                { icon: "fas fa-envelope", url: "mailto:info@nainsoftech.com/" },
                { icon: "fab fa-twitter", url: "#" }
            ]
        },
        services: {
            title: "Services",
            links: [
                { text: "WhatsApp API", url: "#" },
                { text: "Web Development", url: "resp.html" },
                { text: "Google My Business", url: "gmbmanagement.html" },
                { text: "Digital Marketing", url: "social.html" },
                { text: "Google Promotion", url: "googleads.html" }
            ]
        },
        company: {
            title: "Company",
            links: [
                { text: "About Us", url: "about.html" },
                { text: "GMB Profile", url: "gmbmanagement.html" },
                { text: "WhatsApp API", url: "#" },
                // Badge wala link
                { text: "Career", url: "career.html", badge: "HIRING" }, 
                { text: "Contact", url: "contact.html" }
            ]
        },
        contact: {
            title: "Get In Touch",
            items: [
                {   type: "link",
                    // type: "address",
                    label: "Address", 
                    icon: "fas fa-map-marker-alt",
                    // HTML allowed for strong tags
                    value: "<strong>C6, First Floor, Shop-17 Complex, Green Park, Jagatpura - Jaipur-302017</strong>",
                    url: "https://maps.app.goo.gl/rXwArPw8DJnaULSd7",
                },
                { 
                    type: "link",
                    label: "Call Us", 
                    icon: "fa-solid fa-phone",
                    value: "+91 8094063118",
                    url: "tel:+918094063118"
                },
                { 
                    type: "link",
                    label: "Email Us", 
                    icon: "fas fa-envelope",
                    value: "nainsoftech@gmail.com",
                    url: "mailto:nainsoftech@gmail.com"
                },
                { 
                    type: "link",
                    label: "Email Us", 
                    icon: "fas fa-envelope",
                    value: "info@nainsoftech.com",
                    url: "mailto:info@nainsoftech.com"
                }
            ]
        },
        bottomBar: {
            year: new Date().getFullYear(), // Automatic Year
            companyName: "Nain Softech",
            developerText: "Crafted by",
            developerLogo: "Image/nainsoftechlogo.png",
            developerUrl: "#"
        }
    };

    // --- 2. RENDERING LOGIC ---

    function renderFooter() {
        const container = document.getElementById('dynamic-footer-container');
        if (!container) return;

        // A. Generate Social Icons
        const socialHTML = footerData.brand.socials.map(item => 
            `<a href="${item.url}"><i class="${item.icon}"></i></a>`
        ).join('');

        // B. Generate Link Lists (Reusable Function)
        const generateLinks = (links) => links.map(link => {
            const badgeHTML = link.badge ? ` <span class="nsp-hiring-badge">${link.badge}</span>` : '';
            return `<li><a href="${link.url}">${link.text}</a>${badgeHTML}</li>`;
        }).join('');

        
        const contactHTML = footerData.contact.items.map(item => {
            let content = '';
            if (item.type === 'address') {
                content = item.value; // Address text
            } else {
                content = `<a href="${item.url}">${item.value}</a>`; // Phone/Email links
            }

            return `
            <li>
                <div class="nsp-icon"><i class="${item.icon}"></i></div>
                <div class="nsp-info">
                    <span>${item.label}</span>
                    ${content}
                </div>
            </li>`;
        }).join('');

        // D. Construct Full HTML
        const footerHTML = `
        <footer class="nsp-footer-wrapper">
            <div class="nsp-bg-pattern"></div>

            <div class="container nsp-container">
                <div class="row g-4 justify-content-between ">
                    
                    <div class="col-lg-4 col-md-6 ">
                        <div class="nsp-brand-col">
                            <a href="#" class="nsp-logo-link">
                                <img src="${footerData.brand.logo}" alt="${footerData.brand.alt}" class="nsp-main-logo">
                            </a>
                            <p class="nsp-desc">${footerData.brand.description}</p>
                            
                            <h6 class="nsp-sm-title">Follow Us</h6>
                            <div class="nsp-social-grid">
                                ${socialHTML}
                            </div>
                        </div>
                    </div>

                    <div class="col-lg-2 col-md-6" >
                        <h4 class="nsp-heading">${footerData.services.title}</h4>
                        <ul class="nsp-links">
                            ${generateLinks(footerData.services.links)}
                        </ul>
                    </div>

                    <div class="col-lg-2 col-md-6 " >
                        <h4 class="nsp-heading">${footerData.company.title}</h4>
                        <ul class="nsp-links">
                            ${generateLinks(footerData.company.links)}
                        </ul>
                    </div>

                    <div class="col-lg-4 col-md-6 ">
                        <div class="nsp-contact-card shadow-lg">
                            <h4 class="nsp-card-title">${footerData.contact.title}</h4>
                            <ul class="nsp-contact-list">
                                ${contactHTML}
                            </ul>
                        </div>
                    </div>

                </div> 
            </div>

            <div class="nsp-bottom-bar">
                <div class="container">
                    <div class="row align-items-center"nsp-anim-up>
                        <div class="col-md-6 text-center text-md-start mb-2 mb-md-0">
                            <p class="nsp-copyright">
                                &copy; 2019 <strong>${footerData.bottomBar.companyName}</strong>. All Rights Reserved.
                            </p>
                        </div>
                        <div class="col-md-6 text-center text-md-end">
                            <div class="nsp-creator-badge">
                                <span class="muted-text">${footerData.bottomBar.developerText}</span>
                                <a href="${footerData.bottomBar.developerUrl}" class="nsp-creator-link">
                                    <img src="${footerData.bottomBar.developerLogo}" alt="Developer" class="nsp-dev-img">
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>`;

        // Inject HTML
        container.innerHTML = footerHTML;
    }

    // Initialize
    renderFooter();
});



// about section start 
