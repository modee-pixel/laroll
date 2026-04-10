// ---------- COMPLETE MENU DATA ----------
        const menuData = {
            coffee: { 
                name_en: "☕ Coffee", 
                name_ar: "☕ القهوة", 
                items: [
                    { en: "Spanish Latte", ar: "سبانش لاتي", price: "1.400" },
                    { en: "White Mocha", ar: "وايت موكا", price: "1.700" },
                    { en: "Dark Mocha", ar: "دارك موكا", price: "1.700" },
                    { en: "Latte", ar: "لاتيه", price: "1.400" },
                    { en: "Americano", ar: "أمريكانو", price: "1.100" },
                    { en: "Cold Brew", ar: "كولد برو", price: "1.400" },
                    { en: "Creamy Espresso Grand", ar: "كريمي إسبريسو جراند", price: "1.700" },
                    { en: "Cappuccino", ar: "كابتشينو", price: "1.400" },
                    { en: "V60", ar: "V60", price: "1.500" },
                    { en: "Signature V60", ar: "سيقنتشر V60", price: "2.200" },
                    { en: "Caramel Latte", ar: "كراميل لاتيه", price: "1.400" },
                    { en: "Espresso", ar: "إسبريسو", price: "1.000" },
                    { en: "Flat White", ar: "فلات وايت", price: "1.400" }
                ]
            },
            matcha: { 
                name_en: "🍵 Matcha", 
                name_ar: "🍵 الماتشا", 
                items: [
                    { en: "Baby Matcha", ar: "بيبي ماتشا", price: "0.600" },
                    { en: "Matcha", ar: "ماتشا", price: "1.900" },
                    { en: "Cloud Matcha", ar: "كلاود ماتشا", price: "2.200" },
                    { en: "Strawberry Matcha", ar: "ستروبيري ماتشا", price: "2.200" }
                ]
            },
            infusion: { 
                name_en: " Infusion Coffee", 
                name_ar: " قهوة إنفيوجن", 
                items: [
                    { en: "Strawberry V60", ar: "ستروبيري V60", price: "—" },
                    { en: "Chocolate V60", ar: "شوكولاتة V60", price: "—" },
                    { en: "Peach V60", ar: "بيتش V60", price: "—" },
                    { en: "Fruity V60", ar: "فروتي V60", price: "—" }
                ]
            },
            specialtyRolls: { 
                name_en: "🥯 Specialty Rolls", 
                name_ar: "🥯 سبيشالتي رول", 
                items: [
                    { en: "Classic Roll", ar: "كلاسيك رول", price: "2.200" },
                    { en: "Chocolate Roll", ar: "شوكولاتة رول", price: "2.500" },
                    { en: "Caramel Pecan Roll", ar: "كراميل بيكان رول", price: "2.700" },
                    { en: "Pistachio Roll", ar: "بيستاشيو رول", price: "2.500" },
                    { en: "Matcha Roll", ar: "ماتشا رول", price: "2.700" },
                    { en: "Cookie Roll", ar: "كوكي رول", price: "2.700" },
                    { en: "Lotus Roll", ar: "لوتس رول", price: "2.500" },
                    { en: "Oreo Roll", ar: "أوريو رول", price: "2.500" }
                ]
            },
            rollBites: { 
                name_en: "🥯 Roll Bites", 
                name_ar: "🥯 بايتس رول", 
                items: [
                    { en: "Classic Roll", ar: "كلاسيك رول", price: "2.000" },
                    { en: "Chocolate Roll", ar: "شوكولاتة رول", price: "2.400" },
                    { en: "Salted Caramel Pecan", ar: "سولتد كراميل بيكان", price: "2.600" },
                    { en: "Pistachio Roll", ar: "بيستاشيو رول", price: "2.400" },
                    { en: "Matcha Roll", ar: "ماتشا رول", price: "2.600" },
                    { en: "Cookie Roll", ar: "كوكي رول", price: "2.600" },
                    { en: "Lotus Roll", ar: "لوتس رول", price: "2.400" },
                    { en: "Oreo Roll", ar: "أوريو رول", price: "2.400" }
                ]
            },
            cookies: { 
                name_en: "🍪 Cookies", 
                name_ar: "🍪 الكوكيز", 
                items: [
                    { en: "New York Cookies", ar: "نيويورك كوكيز", price: "1.000" },
                    { en: "Oreo Cookies", ar: "أوريو كوكيز", price: "0.900" },
                    { en: "Pistachio Cookies", ar: "بيستا كوكيز", price: "1.200" },
                    { en: "Salted Caramel Cookies", ar: "سولتد كراميل كوكيز", price: "1.300" },
                    { en: "Strawberry Cookies", ar: "ستروبيري كوكيز", price: "1.200" },
                    { en: "Monster Cookies", ar: "مونستر كوكيز", price: "1.500" },
                    { en: "Triple Chocolate", ar: "تريبل شوكولاتة", price: "1.200" },
                    { en: "Lotus Cookies", ar: "لوتس كوكيز", price: "0.900" },
                    { en: "Classic Mini Cookies Box", ar: "بوكس ميني كوكيز كلاسيك", price: "1.600" }
                ]
            },
            waffle: { 
                name_en: "🧇 Waffle Sticks", 
                name_ar: "🧇 وافل ستيك", 
                items: [
                    { en: "Mixed Sauce Waffle Stick", ar: "مكس صوص وافل ستيك", price: "2.200" },
                    { en: "Belgian Waffle Stick", ar: "بلجيكي وافل ستيك", price: "2.200" }
                ]
            }
        };

        let currentLang = 'en';
        let activeCategory = 'coffee';

        // Function to render category buttons
        function renderCategories() {
            const container = document.getElementById('categories');
            if (!container) return;
            container.innerHTML = '';
            for (let key in menuData) {
                const btn = document.createElement('button');
                btn.className = `cat-btn ${activeCategory === key ? 'active' : ''}`;
                btn.textContent = menuData[key][`name_${currentLang}`];
                btn.onclick = () => {
                    activeCategory = key;
                    renderCategories();
                    renderMenu();
                };
                container.appendChild(btn);
            }
        }

        // Function to render menu items
        function renderMenu() {
            const grid = document.getElementById('menuGrid');
            if (!grid) return;
            const category = menuData[activeCategory];
            if (!category) return;
            grid.innerHTML = '';
            category.items.forEach(item => {
                const div = document.createElement('div');
                div.className = 'menu-item';
                const name = currentLang === 'en' ? item.en : item.ar;
                let priceDisplay;
                if (item.price === '—') {
                    priceDisplay = currentLang === 'en' ? '— Price TBA' : '— السعر قريبًا';
                } else {
                    priceDisplay = `${item.price} ${currentLang === 'en' ? 'OMR' : 'ر.ع'}`;
                }
                div.innerHTML = `
                    <div class="item-name">${name}</div>
                    <div class="item-price ${item.price === '—' ? 'price-na' : ''}">${priceDisplay}</div>
                `;
                grid.appendChild(div);
            });
        }

        // Function to update all text translations
        function updateLanguage() {
            const elements = document.querySelectorAll('[data-key]');
            const translations = {
                nav_home: { en: 'Home', ar: 'الرئيسية' },
                nav_menu: { en: 'Menu', ar: 'القائمة' },
                nav_about: { en: 'About', ar: 'عننا' },
                nav_contact: { en: 'Contact', ar: 'اتصل بنا' },
                hero_sub: { en: 'Bakery & Coffee • Specialty Drinks • Artisan Rolls', ar: 'مخبز وقهوة • مشروبات خاصة • رولات حرفية' },
                hero_btn: { en: 'View Menu', ar: 'استعرض القائمة' },
                menu_title: { en: 'Our Menu', ar: 'قائمتنا' },
                about_title: { en: 'Our Story', ar: 'قصتنا' },
                about1: { en: 'La Roll was founded in 2026 with a simple belief: that every roll, every coffee, and every moment should be extraordinary. What started as a small artisan bakery has grown into a beloved destination for those who seek quality, creativity, and warmth.', ar: 'تأسست لا رول في  2026 بإيمان بسيط: أن كل رول، كل قهوة، وكل لحظة يجب أن تكون استثنائية. ما بدأ كمخبز حرفي صغير نما ليصبح وجهة محبوبة لأولئك الذين يبحثون عن الجودة والإبداع والدفء.' },
                about2: { en: 'Our name represents more than just our signature rolls — it\'s about rolling beyond ordinary expectations. We combine traditional baking techniques with innovative flavors, using only the finest ingredients.', ar: 'اسمنا يمثل أكثر من مجرد رولاتنا المميزة - إنه يتعلق بالتجاوز عن التوقعات العادية. نحن نجمع بين تقنيات الخبز التقليدية والنكهات المبتكرة، باستخدام فقط أفضل المكونات.' },
                about_unique: { en: '✨ What Makes Us Unique?', ar: '✨ ما الذي يجعلنا فريدين؟' },
                about3: { en: '• Handcrafted specialty rolls with unique flavor profiles\n• Premium coffee sourced from ethical farms\n• Signature V60 and infusion coffee experiences\n• Warm, inviting atmosphere where every guest feels like family', ar: '• رولات حرفية بنكهات فريدة\n• قهوة فاخرة من مزارع أخلاقية\n• تجارب V60 وقهوة منقوعة مميزة\n• أجواء دافئة ومرحبة حيث يشعر كل ضيف كأنه في منزله' },
                about4: { en: 'Established: 2026 — Born from passion, raised on quality.', ar: 'تأسست: 2026 — وُلدت من الشغف، تربت على الجودة.' },
                contact_title: { en: 'Get In Touch', ar: 'تواصل معنا' },
                contact_phone: { en: 'Phone', ar: 'الهاتف' },
                contact_location: { en: 'Location', ar: 'الموقع' }
            };
            
            for (let [key, val] of Object.entries(translations)) {
                const el = document.querySelector(`[data-key="${key}"]`);
                if (el) el.textContent = val[currentLang];
            }
            
            renderCategories();
            renderMenu();
            
            if (currentLang === 'ar') {
                document.body.classList.add('rtl');
            } else {
                document.body.classList.remove('rtl');
            }
        }

        // Language toggle event listeners
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                currentLang = btn.dataset.lang;
                updateLanguage();
            });
        });

        // Smooth scroll for navigation links
        document.querySelectorAll('.nav-links a, .btn[href="#menu"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        // Initialize the page
        renderCategories();
        renderMenu();
        updateLanguage();