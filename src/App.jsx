import { AnimatePresence, motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import './App.css'

/* ──────────────────────────────────────
   DATA
   ────────────────────────────────────── */

const floatingFoodImages = [
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=220&h=220&fit=crop',
  'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=220&h=220&fit=crop',
  'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=220&h=220&fit=crop',
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=220&h=220&fit=crop',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=220&h=220&fit=crop',
  'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=220&h=220&fit=crop',
]

const dropdownMenus = {
  Solutions: {
    kind: 'solutions',
    items: [
      {
        icon: '🥤',
        title: 'Allergy Scanning',
        description: 'Scan groceries and even bottled water to reveal hidden ingredients',
        href: '/solutions/allergy-scanning',
      },
      {
        icon: '🌽',
        title: 'Gluten Free Scanning',
        description: 'Wheat, barley, rye, or derivatives, the scanner flags any gluten-containing ingredients',
        href: '/solutions/gluten-free-scanning',
      },
      {
        icon: '🥛',
        title: 'Dairy and Lactose Scanning',
        description: 'Detect common dairy-derived ingredients like casein, whey, lactose, and more',
        href: '/solutions/dairy-scanning',
      },
      {
        icon: '🥬',
        title: 'Ingredient Checking',
        description: 'Decode complex ingredient labels in seconds, with easy-to-understand alerts',
        href: '/solutions/ingredient-checking',
      },
    ],
    feature: {
      title: 'We Bought Eggs From Every Store... What We Discovered About Pasture-Free and Cage-Free Will Shock You!',
      href: '/blogs/egg-labels',
      image:
        'https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=560&h=760&fit=crop',
    },
  },
  Blog: {
    kind: 'blog',
    posts: [
      {
        title: 'We Bought Eggs From Every Store... What We Discovered Will SHOCK You!',
        excerpt: 'Not all eggs are created equal. We decoded the confusing labels on egg cartons so your family can shop smarter.',
        href: '/blogs/egg-labels',
        image:
          'https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=420&h=260&fit=crop',
      },
      {
        title: '5 Healthy Kitchen Swaps to Eliminate Microplastics and Toxins',
        excerpt: 'Your kitchen could be quietly exposing you to harmful microplastics. Here are simple swaps that help.',
        href: '/blogs/kitchen-swaps',
        image:
          'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=420&h=260&fit=crop',
      },
    ],
  },
  Food: {
    kind: 'food',
    categories: [
      { icon: '🥣', label: 'Breakfast Cereals', href: '/foods/breakfast-cereals' },
      { icon: '🧂', label: 'Sauces And Condiments', href: '/foods/sauces-condiments' },
      { icon: '🍟', label: 'Snacks Salty', href: '/foods/snacks-salty' },
      { icon: '🍪', label: 'Snacks Sweet', href: '/foods/snacks-sweet' },
      { icon: '🍦', label: 'Ice Cream And Frozen Dairy', href: '/foods/frozen-dairy' },
      { icon: '🍼', label: 'Baby And Infant Food', href: '/foods/baby-infant' },
    ],
  },
}

const peopleAvatars = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop',
]

const phoneCarouselItems = [
  {
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=300&h=200&fit=crop',
    productImage: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=160&h=160&fit=crop',
    title: 'Sourlittles',
    author: 'YumEarth',
    scoreNum: '84/100',
    scoreLabel: 'Excellent',
    scoreColor: '#6a994e',
    note: 'This product\'s score is impacted mainly by the presence of processed sugars like organic cane sugar and organic rice syrup, which can be concerning for your family\'s health, especially since you prefer to avoid processed foods and harmful additives.',
  },
  {
    image: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=300&h=200&fit=crop',
    productImage: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=160&h=160&fit=crop',
    title: 'Strawberry Vanilla Tonic',
    author: 'Olipop',
    scoreNum: '94/100',
    scoreLabel: 'Excellent',
    scoreColor: '#6a994e',
    note: 'Excellent choice! This is made with simple, whole-food ingredients and no added sugars or artificial flavors. Great for the whole family to enjoy any time.',
  },
  {
    image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=300&h=200&fit=crop',
    productImage: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=160&h=160&fit=crop',
    title: 'Fig and Olive Crackers',
    author: 'Lesley Stowe',
    scoreNum: '46/100',
    scoreLabel: 'Avoid',
    scoreColor: '#e76f51',
    note: 'Low score mainly comes from processed sugars and additives. Consider cleaner alternatives for daily snacking.',
  },
  {
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&h=200&fit=crop',
    productImage: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=160&h=160&fit=crop',
    title: 'Larabar Cashew',
    author: 'Larabar',
    scoreNum: '91/100',
    scoreLabel: 'Excellent',
    scoreColor: '#6a994e',
    note: 'Great choice! Made with simple, whole-food ingredients like dates and cashews. Just watch the natural sugar content if you\'re eating these often.',
  },
  {
    image: 'https://images.unsplash.com/photo-1543168256-418811576931?w=300&h=200&fit=crop',
    productImage: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=160&h=160&fit=crop',
    title: 'Raincoast Crisps',
    author: 'Lesley Stowe',
    scoreNum: '72/100',
    scoreLabel: 'Good',
    scoreColor: '#6a994e',
    note: 'Mostly clean ingredients, but contains some processed oils. A decent option if consumed in moderation.',
  },
  {
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300&h=200&fit=crop',
    productImage: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=160&h=160&fit=crop',
    title: 'San Pellegrino',
    author: 'Nestlé Waters',
    scoreNum: '98/100',
    scoreLabel: 'Excellent',
    scoreColor: '#6a994e',
    note: 'Excellent choice! This is just natural mineral water with no added sugars or artificial flavors. One of the safest choices you can make.',
  },
]

const howItWorksData = [
  {
    title: 'Scan & Detect',
    image: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=600&h=400&fit=crop',
    description: 'When you open Olive simply scan the barcode to instantly detect product ingredients. Olive\'s intuitive design means busy parents can quickly see which items contain harmful substances, delivering peace of mind with every scan.',
  },
  {
    title: 'Data Analysis & Validation',
    image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600&h=400&fit=crop',
    description: 'After scanning, our food scanner app compares product data with an extensive, up-to-date food database. Using expert nutritional guidelines, Olive filters out potentially dangerous ingredients so you never have to second guess.',
  },
  {
    title: 'Actionable Insights & Recommendations',
    image: 'https://images.unsplash.com/photo-1543168256-418811576931?w=600&h=400&fit=crop',
    description: 'Once analyzed, Olive provides tailored insights and healthier product suggestions. Olive proactively flags harmful ingredients and offers personalized recommendations, empowering you to make better choices for your family\'s health & nutrition.',
  },
]

const featureChecklist = [
  'Identifies over 200+ harmful additives instantly',
  'Personalized allergy & dietary preference filters',
  'Expert-backed nutritional scoring system',
  'Find healthier alternatives in seconds',
  'Track your family\'s food safety over time',
]

const ingredientTags = [
  { label: 'Organic Cane Sugar', status: 'safe', icon: '✓' },
  { label: 'Natural Flavors', status: 'warn', icon: '⚠' },
  { label: 'Red Dye #40', status: 'danger', icon: '✕' },
  { label: 'Whole Wheat Flour', status: 'safe', icon: '✓' },
  { label: 'High Fructose Corn Syrup', status: 'danger', icon: '✕' },
  { label: 'Vitamin D3', status: 'safe', icon: '✓' },
  { label: 'Sodium Benzoate', status: 'warn', icon: '⚠' },
  { label: 'Citric Acid', status: 'safe', icon: '✓' },
]

const ingredientListItems = [
  { name: 'Organic Oats', safe: true },
  { name: 'Cane Sugar', safe: true },
  { name: 'Natural Flavors', safe: null },
  { name: 'Soy Lecithin', safe: false },
  { name: 'Vitamin B12', safe: true },
  { name: 'Carrageenan', safe: false },
  { name: 'Sea Salt', safe: true },
]

const testimonialsData = [
  {
    quote: "Olive has completely changed how I shop for my kids. I feel so much more confident reading labels now!",
    name: 'Sarah M.',
    role: 'Mother of 2',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop',
  },
  {
    quote: "As someone with gluten sensitivity, this app is a lifesaver. No more guessing what's safe to eat.",
    name: 'Michael R.',
    role: 'Fitness Coach',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop',
  },
  {
    quote: "The ingredient breakdowns are incredible. I discovered so many hidden additives in products I used daily.",
    name: 'Priya K.',
    role: 'Nutritionist',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&h=120&fit=crop',
  },
]

const comparisonFeatures = [
  'Ingredient Safety Scoring',
  'Allergen Detection',
  'Personalized Diet Filters',
  'Expert-Backed Research',
  'Healthier Alternatives',
  'Family Profiles',
  'Offline Scanning',
]

const faqData = [
  {
    q: 'How does the Olive food scanner work?',
    a: 'Simply scan the barcode of any grocery product using your phone camera. Our AI-powered system instantly analyzes every ingredient and provides a clear health score, highlights any concerning additives, and suggests healthier alternatives when available.',
  },
  {
    q: 'Is Olive free to use?',
    a: 'Olive offers a free tier with basic scanning features. For unlimited scans, personalized dietary filters, family profiles, and access to our full ingredient database, you can upgrade to our Premium plans starting at $4.99/month.',
  },
  {
    q: 'What dietary restrictions does Olive support?',
    a: 'Olive supports a wide range of dietary needs including gluten-free, dairy-free, nut-free, vegan, vegetarian, keto, paleo, and many more. You can customize multiple profiles for different family members. Each profile can have its own set of allergen alerts and preferences.',
  },
  {
    q: 'How accurate is the ingredient analysis?',
    a: 'Our database is maintained by a team of food scientists and nutritionists. We cross-reference multiple data sources and regulatory databases to ensure accuracy. Our ingredient safety ratings are backed by peer-reviewed scientific research.',
  },
  {
    q: 'Can I use Olive for my entire family?',
    a: 'Yes! With Olive Premium, you can create individual profiles for each family member with their own dietary restrictions and allergen alerts. This makes shopping for family members with different needs simple and safe.',
  },
]

const pricingPlans = [
  {
    name: 'Monthly',
    price: '$4.99',
    period: '/mo',
    desc: 'Perfect for trying out all premium features with full flexibility.',
    features: [
      'Unlimited food scans',
      'Full ingredient analysis',
      'Allergen detection & alerts',
      'Personalized diet filters',
      'Healthier alternatives',
    ],
    dark: false,
  },
  {
    name: 'Yearly',
    price: '$29.99',
    period: '/yr',
    desc: 'Best value — save over 50% with our annual plan.',
    features: [
      'Everything in Monthly',
      'Family profiles (up to 5)',
      'Offline scanning mode',
      'Priority support',
      'Early access to new features',
    ],
    dark: true,
    badge: 'Best Value',
  },
]

const CAROUSEL_INTERVAL_MS = 4000
const CAROUSEL_SLIDE_DURATION_S = 0.7

/** Floating bubble motion configs */
const bubbleFloatConfigs = [
  { x: [-4, 6, -4], y: [-12, 8, -12], dur: 6.2 },
  { x: [3, -5, 3], y: [7, -14, 7], dur: 7.4 },
  { x: [-6, 4, -6], y: [-8, 12, -8], dur: 5.8 },
  { x: [5, -3, 5], y: [10, -10, 10], dur: 8.0 },
  { x: [-3, 7, -3], y: [-14, 6, -14], dur: 6.6 },
  { x: [4, -6, 4], y: [8, -12, 8], dur: 7.0 },
]

/* ──────────────────────────────────────
   HELPERS
   ────────────────────────────────────── */

function ChevronDownIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="nav-chevron"
      aria-hidden="true"
    >
      <path d="M6 9l6 6l6 -6" />
    </svg>
  )
}

function FaqChevron({ open }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`faq-chevron ${open ? 'faq-chevron-open' : ''}`}
      aria-hidden="true"
    >
      <path d="M6 9l6 6l6 -6" />
    </svg>
  )
}

/** Scroll-revealed section wrapper */
function RevealSection({ children, className = '', id }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.section
      ref={ref}
      id={id}
      className={className}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  )
}

/* ──────────────────────────────────────
   APP
   ────────────────────────────────────── */

function App() {
  const [openMenu, setOpenMenu] = useState(null)
  const [isMobileNav, setIsMobileNav] = useState(false)
  const [activeCarouselIndex, setActiveCarouselIndex] = useState(0)
  const [openFaq, setOpenFaq] = useState(null)

  useEffect(() => {
    const updateMobile = () => {
      setIsMobileNav(window.innerWidth <= 950)
    }
    updateMobile()
    window.addEventListener('resize', updateMobile)
    return () => window.removeEventListener('resize', updateMobile)
  }, [])

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveCarouselIndex(
        (current) => (current + 1) % phoneCarouselItems.length,
      )
    }, CAROUSEL_INTERVAL_MS)
    return () => window.clearInterval(intervalId)
  }, [])

  /* ── Dropdown rendering ── */

  const renderDropdownContent = (menuName) => {
    const menu = dropdownMenus[menuName]

    if (menu.kind === 'solutions') {
      return (
        <div className="dropdown-solutions">
          <div className="solutions-grid">
            {menu.items.map((item) => (
              <a key={item.title} href={item.href} className="solution-item">
                <span className="solution-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </a>
            ))}
          </div>
          <a
            href={menu.feature.href}
            className="solutions-feature"
            style={{ backgroundImage: `url("${menu.feature.image}")` }}
          >
            <span>{menu.feature.title}</span>
          </a>
        </div>
      )
    }

    if (menu.kind === 'blog') {
      return (
        <div className="dropdown-blog">
          {menu.posts.map((post) => (
            <a key={post.title} href={post.href} className="blog-card">
              <img src={post.image} alt={post.title} loading="lazy" />
              <div>
                <h4>{post.title}</h4>
                <p>{post.excerpt}</p>
              </div>
            </a>
          ))}
        </div>
      )
    }

    return (
      <div className="dropdown-food">
        {menu.categories.map((category) => (
          <a key={category.label} href={category.href} className="food-menu-item">
            <span className="food-menu-icon" aria-hidden="true">
              {category.icon}
            </span>
            <span>{category.label}</span>
          </a>
        ))}
      </div>
    )
  }

  const renderDropdown = (menuName, href) => (
    <div
      className="nav-item-group"
      onMouseEnter={() => {
        if (!isMobileNav) setOpenMenu(menuName)
      }}
      onMouseLeave={() => {
        if (!isMobileNav) {
          setOpenMenu((current) => (current === menuName ? null : current))
        }
      }}
    >
      <a
        className="nav-link nav-link-dropdown"
        href={href}
        aria-haspopup="true"
        aria-expanded={openMenu === menuName}
        onClick={(event) => {
          if (isMobileNav) {
            event.preventDefault()
            setOpenMenu((current) => (current === menuName ? null : menuName))
          }
        }}
      >
        <span>{menuName}</span>
        <ChevronDownIcon />
      </a>

      <AnimatePresence>
        {openMenu === menuName ? (
          <motion.div
            className={`dropdown-panel dropdown-panel-${menuName.toLowerCase()}`}
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {renderDropdownContent(menuName)}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )

  /* ── RENDER ── */

  return (
    <main className="page">
      {/* ═══════ NAVBAR ═══════ */}
      <motion.header
        className="navbar"
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        <a className="brand" href="/">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 235 43"
            fill="none"
            className="brand-logo"
            aria-label="Olive"
            role="img"
          >
            <path d="M51.3794 22.8744C50.7456 22.6747 46.7038 24.7708 46.4888 25.6298C46.2737 26.4887 54.0113 42.1087 54.7547 42.4371C55.498 42.7654 58.468 42.7291 58.8188 42.4371C59.1695 42.145 67.2049 26.4956 66.9432 25.6298C66.6816 24.7638 62.7917 21.8492 61.5307 22.8744C60.2698 23.8996 56.4767 33.0691 56.4767 33.0691C56.4767 33.0691 52.0133 23.0741 51.3794 22.8744Z" fill="#AEB93E" />
            <path fillRule="evenodd" clipRule="evenodd" d="M75.784 34.6549C74.9453 34.6396 74.1819 34.6257 73.5794 34.6257C73.5794 35.1707 73.8896 36.1295 76.0495 36.551C77.4942 36.8329 79.4763 36.2989 80.783 35.947C81.4298 35.7728 81.9112 35.643 82.0796 35.6792C82.5881 35.7881 84.9857 38.8758 84.1137 40.5468C83.2419 42.2178 73.325 44.361 69.4745 40.1109C65.624 35.8608 65.5514 30.4845 68.1668 26.852C70.7824 23.2194 73.979 22.7109 76.3402 22.7109C78.7012 22.7109 81.6239 23.0979 84.1137 26.2344C86.6036 29.3712 84.4095 34.1559 83.4599 34.4078C82.0959 34.7696 78.5345 34.7049 75.784 34.6549ZM73.5793 31.1021C73.7851 30.2787 74.6744 28.7733 76.558 28.632C78.9653 28.4514 78.709 30.1096 78.5748 30.9787C78.5681 31.0219 78.5616 31.0632 78.5559 31.1021H73.5793Z" fill="#AEB93E" />
            <path d="M32.4408 13.3464C32.0595 12.6154 26.9215 13.2964 26.636 13.7735C26.3506 14.2505 27.3026 41.5301 27.4797 41.8046C27.657 42.079 37.0964 42.036 37.3851 41.8046C37.6739 41.5731 37.7469 36.9571 37.3851 36.5275C37.0234 36.0979 32.8783 36.1003 32.8783 36.1003C32.8783 36.1003 32.8219 14.0773 32.4408 13.3464Z" fill="#AEB93E" />
            <path d="M44.7833 23.9464C43.9394 23.3245 39.7642 23.1024 38.9202 23.9464C38.0763 24.7903 38.3872 40.6473 38.9202 41.58C39.4532 42.5128 43.9394 42.2907 44.7833 41.58C45.6273 40.8693 45.6273 24.5682 44.7833 23.9464Z" fill="#AEB93E" />
            <path d="M44.7833 14.607C43.9394 13.9851 39.7642 13.7631 38.9202 14.607C38.0763 15.4508 38.3872 19.8595 38.9202 20.7923C39.4532 21.725 43.9394 21.503 44.7833 20.7923C45.6273 20.0816 45.6273 15.2288 44.7833 14.607Z" fill="#AEB93E" />
            <path d="M11.6445 7.9541C12.4104 9.37799 12.8738 10.4285 12.7638 12.2955" stroke="#B47E54" strokeWidth="1.74943" strokeLinecap="round" />
            <path d="M25.1663 27.0132C25.1663 35.8274 22.081 42.9728 12.5992 42.9728C3.1175 42.9728 0.0322266 35.8274 0.0322266 27.0132C0.0322266 18.1991 7.69597 12.3589 12.5992 12.3589C17.5025 12.3589 25.1663 18.1991 25.1663 27.0132Z" fill="#AEB93E" />
            <path d="M25.1668 27.0132C25.1668 35.8272 22.0816 42.9726 12.5998 42.9726C8.59668 42.9726 5.73372 41.6989 3.76172 39.5639C6.2414 40.6582 9.69106 41.6785 13.4808 41.3384C17.2705 40.9983 23.0118 39.5639 25.1668 27.0132Z" fill="black" fillOpacity="0.17" />
            <path d="M22.2615 1.75041C21.7345 0.808721 17.9008 0.622276 15.7399 1.7504C13.5792 2.87853 12.5756 5.55323 12.7304 7.92803C13.9888 8.30191 15.5759 8.67554 18.2322 7.56102C20.8882 6.44651 22.6101 3.11565 22.2615 1.75041Z" fill="#AEB93E" />
            <path d="M20.5462 2.678C20.721 2.20308 16.6358 6.00599 13.0654 7.26714C13.0654 7.26714 15.7484 6.79644 17.2876 5.70094C18.8267 4.60545 20.2372 3.5175 20.5462 2.678Z" fill="#8F9838" />
            <path d="M5.94531 23.5363C5.94531 22.4632 6.81526 21.5933 7.8884 21.5933C8.96155 21.5933 9.83151 22.4632 9.83151 23.5363V24.0836C9.83151 25.1567 8.96155 26.0266 7.8884 26.0266C6.81526 26.0266 5.94531 25.1567 5.94531 24.0836V23.5363Z" fill="#2D2D2D" />
            <path d="M15.3652 23.5363C15.3652 22.4632 16.2351 21.5933 17.3083 21.5933C18.3814 21.5933 19.2514 22.4632 19.2514 23.5363V24.0836C19.2514 25.1567 18.3814 26.0266 17.3083 26.0266C16.2351 26.0266 15.3652 25.1567 15.3652 24.0836V23.5363Z" fill="#2D2D2D" />
            <path d="M11.168 25.903C11.4712 26.3679 11.9867 26.6672 12.6389 26.6672C13.4864 26.6672 13.8868 26.378 14.2133 25.8237" stroke="#2D2D2D" strokeWidth="0.728929" strokeLinecap="round" />
          </svg>
        </a>

        <nav
          className="nav-links"
          aria-label="Primary"
          onMouseLeave={() => {
            if (!isMobileNav) setOpenMenu(null)
          }}
        >
          {renderDropdown('Solutions', '/')}
          <a className="nav-link nav-link-plain" href="#features">
            <span>Features</span>
          </a>
          <a className="nav-link nav-link-plain" href="#pricing">
            <span>Pricing</span>
          </a>
          {renderDropdown('Blog', '/blogs')}
          <a className="nav-link nav-link-plain" href="/restaurants">
            <span>Restaurants</span>
          </a>
          {renderDropdown('Food', '/foods')}
        </nav>

        <div className="nav-actions">
          <a className="sign-in" href="/">
            Sign in
          </a>
          <motion.a
            className="get-olive"
            href="/"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Get Olive <span aria-hidden="true">→</span>
          </motion.a>
        </div>
      </motion.header>

      {/* ═══════ HERO ═══════ */}
      <section className="hero-section">
        <motion.div
          className="social-proof"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: 'easeOut' }}
        >
          <div className="avatars" aria-hidden="true">
            {peopleAvatars.map((avatar, index) => (
              <img
                key={avatar}
                src={avatar}
                alt=""
                loading="lazy"
                className={`avatar avatar-${index + 1}`}
              />
            ))}
          </div>
          Trusted by thousands of healthy families
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
        >
          The Safest Way to
          <br />
          Shop for Groceries
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.33, ease: 'easeOut' }}
        >
          Use the Olive Food Scanner App to Instantly Eliminate Harmful Ingredients
          from Your Family&apos;s Diet and Get Expert-Backed Food Insights
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.42, ease: 'easeOut' }}
        >
          <motion.a
            className="btn btn-primary"
            href="/"
            whileHover={{ y: -2, boxShadow: '0 10px 20px rgba(37, 65, 25, 0.24)' }}
          >
             Download for iOS
          </motion.a>
        </motion.div>

        <motion.div
          className="phone-wrapper"
          initial={{ opacity: 0, y: 42 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Floating food bubbles with independent sinusoidal motion */}
          <div className="floating-products" aria-hidden="true">
            {floatingFoodImages.map((image, index) => (
              <motion.span
                key={`${image}-${index}`}
                className="food-bubble"
                animate={{
                  x: bubbleFloatConfigs[index]?.x || [0, 5, 0],
                  y: bubbleFloatConfigs[index]?.y || [0, -10, 0],
                }}
                transition={{
                  duration: bubbleFloatConfigs[index]?.dur || 6,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: 'easeInOut',
                }}
              >
                <img src={image} alt="" loading="lazy" />
              </motion.span>
            ))}
          </div>

          <motion.article
            className="phone"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
          >
            <div className="phone-notch" />

            {/* Centered carousel — shows 3 items, center item focused */}
            <div className="scan-preview">
              <div className="carousel-viewport">
                <AnimatePresence initial={false}>
                  {[-1, 0, 1].map((offset) => {
                    const idx = (activeCarouselIndex + offset + phoneCarouselItems.length) % phoneCarouselItems.length
                    const item = phoneCarouselItems[idx]
                    const isCenter = offset === 0
                    return (
                      <motion.div
                        key={`${idx}-${offset}`}
                        className={`carousel-item ${isCenter ? 'carousel-item-center' : 'carousel-item-side'}`}
                        style={{
                          left: `${(offset + 1) * 33.33}%`,
                          transform: `translateX(-50%) scale(${isCenter ? 1.08 : 0.82})`,
                        }}
                        initial={{ opacity: 0 }}
                        animate={{
                          opacity: isCenter ? 1 : 0.4,
                          filter: isCenter ? 'blur(0px)' : 'blur(1.5px)',
                        }}
                        transition={{ duration: CAROUSEL_SLIDE_DURATION_S, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <img src={item.image} alt={item.title} loading="lazy" />
                      </motion.div>
                    )
                  })}
                </AnimatePresence>
              </div>
            </div>

            {/* Synced product info card — updates when carousel slides */}
            <AnimatePresence mode="wait">
              <motion.div
                key={phoneCarouselItems[activeCarouselIndex].title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="card card-main">
                  <div className="card-header-row">
                    <img
                      className="card-product"
                      src={phoneCarouselItems[activeCarouselIndex].productImage}
                      alt={phoneCarouselItems[activeCarouselIndex].title}
                      loading="lazy"
                    />
                    <div className="card-title-col">
                      <h2>{phoneCarouselItems[activeCarouselIndex].title}</h2>
                      <p className="author">{phoneCarouselItems[activeCarouselIndex].author}</p>
                    </div>
                  </div>
                  <div className="card-score-row">
                    <span className="score-olive-icon" aria-hidden="true">🫒</span>
                    <div className="score-info">
                      <span className="score-number">{phoneCarouselItems[activeCarouselIndex].scoreNum}</span>
                      <span className="score-label-text" style={{ color: phoneCarouselItems[activeCarouselIndex].scoreColor }}>
                        {phoneCarouselItems[activeCarouselIndex].scoreLabel}
                      </span>
                    </div>
                    <div className="card-actions">
                      <span className="card-action-icon" aria-label="Like">♡</span>
                      <span className="card-action-icon" aria-label="Share">↗</span>
                    </div>
                  </div>
                </div>
                <div className="card card-note">
                  <div className="card-note-header">
                    <span className="oliver-mascot" aria-hidden="true">🫒</span>
                    <strong>Oliver Says:</strong>
                  </div>
                  <p>
                    &ldquo;{phoneCarouselItems[activeCarouselIndex].note}&rdquo;
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.article>
        </motion.div>
      </section>

      {/* ═══════ HOW IT WORKS ═══════ */}
      <RevealSection className="section-wrapper how-it-works">
        <div className="section-inner">
          <div className="hiw-heading-row">
            <h2 className="hiw-main-heading">How the Olive Food<br />Scanner App Works</h2>
            <div className="hiw-mascot" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 90" fill="none" width="72" height="82">
                <ellipse cx="40" cy="55" rx="32" ry="34" fill="#AEB93E" />
                <ellipse cx="40" cy="55" rx="32" ry="34" fill="black" fillOpacity="0.05" />
                <path d="M38 22C38.5 18 42 12 48 10C54 8 56 12 54 14C52 16 42 20 38 22Z" fill="#AEB93E" />
                <path d="M38 22C38.5 18 42 12 48 10" stroke="#8F9838" strokeWidth="1.5" fill="none" />
                <path d="M40 24C40 20 39 14 38 22" stroke="#B47E54" strokeWidth="2" strokeLinecap="round" />
                <circle cx="30" cy="48" r="4" fill="#2D2D2D" />
                <circle cx="50" cy="48" r="4" fill="#2D2D2D" />
                <path d="M36 58C37.5 60 42.5 60 44 58" stroke="#2D2D2D" strokeWidth="1.5" strokeLinecap="round" fill="none" />
              </svg>
            </div>
          </div>
          <div className="hiw-dots" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="hiw-dot" style={{
                left: `${10 + Math.random() * 80}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.3}s`,
                opacity: 0.25 + Math.random() * 0.35,
              }} />
            ))}
          </div>
          <div className="hiw-grid">
            {howItWorksData.map((item, i) => (
              <motion.div
                key={item.title}
                className="hiw-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15, ease: 'easeOut' }}
              >
                <h3 className="hiw-card-title">{item.title}</h3>
                <div className="hiw-card-image">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  {i === 1 && (
                    <div className="hiw-safe-badge">
                      <span>✓</span> Safe to consume
                    </div>
                  )}
                </div>
                <p className="hiw-card-desc">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* ═══════ FEATURES — DARK GREEN ═══════ */}
      <RevealSection className="section-wrapper features-section" id="features">
        <div className="section-inner features-inner">
          <div className="features-text-col">
            <span className="section-tag" style={{ color: 'rgba(255,255,255,0.5)' }}>
              Why Olive
            </span>
            <h2 className="section-heading section-heading-white">
              Know Every Ingredient Before You Buy
            </h2>
            <p className="section-subtext section-subtext-white">
              Our expert-backed analysis helps you make safer choices for your family — every single time.
            </p>
            <ul className="features-check-list">
              {featureChecklist.map((item) => (
                <li key={item}>
                  <span className="check-icon" aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="features-visual">
            <motion.div
              className="feature-score-card"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2, ease: 'easeOut' }}
            >
              <div className="feature-score-card-header">
                <img
                  src="https://images.unsplash.com/photo-1547592180-85f173990554?w=160&h=160&fit=crop"
                  alt="Product"
                  loading="lazy"
                />
                <div>
                  <h4>Strawberry Tonic</h4>
                  <p>Olipop</p>
                </div>
              </div>
              <div className="score-bar-container">
                <div className="score-label">Health Score</div>
                <div className="score-bar">
                  <motion.div
                    className="score-fill score-fill-good"
                    initial={{ width: 0 }}
                    whileInView={{ width: '92%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
                  />
                </div>
                <div className="score-value">92/100</div>
                <div className="score-rating rating-good">Excellent</div>
              </div>
            </motion.div>
          </div>
        </div>
      </RevealSection>

      {/* ═══════ INGREDIENT ANALYSIS ═══════ */}
      <RevealSection className="section-wrapper ingredients-section">
        <div className="section-inner ingredients-inner">
          <div className="ingredients-visual">
            <motion.div
              className="ingredients-phone"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            >
              <div className="ingredients-phone-screen">
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 14, color: '#1d1d1d' }}>
                  Ingredient List
                </div>
                {ingredientListItems.map((item) => (
                  <div key={item.name} className="ing-item">
                    <span>{item.name}</span>
                    <span className="ing-status" aria-hidden="true">
                      {item.safe === true ? '✅' : item.safe === false ? '❌' : '⚠️'}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
          <div>
            <span className="section-tag">Ingredient Analysis</span>
            <h2 className="section-heading">Decode Every Label in Seconds</h2>
            <p className="section-subtext">
              Our AI flags harmful additives, allergens, and misleading marketing claims so you never have to guess.
            </p>
            <div className="ingredient-tags-container">
              {ingredientTags.map((tag, i) => (
                <motion.span
                  key={tag.label}
                  className={`ingredient-tag tag-${tag.status}`}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.06, ease: 'easeOut' }}
                >
                  <span className="tag-icon" aria-hidden="true">{tag.icon}</span>
                  {tag.label}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* ═══════ TESTIMONIALS ═══════ */}
      <RevealSection className="section-wrapper testimonials-section">
        <div className="section-inner section-center">
          <span className="section-tag">Testimonials</span>
          <h2 className="section-heading">Real Families, Real Results</h2>
          <p className="section-subtext">
            Thousands of families trust Olive to make safer grocery shopping decisions every day.
          </p>
          <div className="testimonials-grid">
            {testimonialsData.map((t, i) => (
              <motion.div
                key={t.name}
                className="testimonial-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
              >
                <div className="testimonial-stars" aria-label="5 stars">★★★★★</div>
                <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                <div className="testimonial-author">
                  <img src={t.avatar} alt={t.name} loading="lazy" />
                  <div className="testimonial-author-info">
                    <h4>{t.name}</h4>
                    <p>{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* ═══════ COMPARISON ═══════ */}
      <RevealSection className="section-wrapper comparison-section">
        <div className="section-inner section-center">
          <span className="section-tag">Why Olive</span>
          <h2 className="section-heading">Olive vs. The Rest</h2>
          <p className="section-subtext">
            See how Olive stacks up against other food scanning apps on the market.
          </p>
          <div className="comparison-card">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>Olive</th>
                  <th>Others</th>
                </tr>
              </thead>
              <tbody>
                {comparisonFeatures.map((feature) => (
                  <tr key={feature}>
                    <td>{feature}</td>
                    <td><span className="comp-yes">✓</span></td>
                    <td><span className="comp-no">✕</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </RevealSection>

      {/* ═══════ PRICING ═══════ */}
      <RevealSection className="section-wrapper pricing-section" id="pricing">
        <div className="section-inner section-center">
          <span className="section-tag">Pricing</span>
          <h2 className="section-heading">Simple, Transparent Pricing</h2>
          <p className="section-subtext">
            Choose the plan that works best for your family. Cancel anytime.
          </p>
          <div className="pricing-grid">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={plan.name}
                className={`pricing-card ${plan.dark ? 'pricing-card-dark' : 'pricing-card-light'}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12, ease: 'easeOut' }}
              >
                {plan.badge && <div className="pricing-badge">{plan.badge}</div>}
                <h3 className="pricing-plan-name">{plan.name}</h3>
                <p className="pricing-price">
                  {plan.price}
                  <span>{plan.period}</span>
                </p>
                <p className="pricing-desc">{plan.desc}</p>
                <ul className="pricing-features">
                  {plan.features.map((f) => (
                    <li key={f}>
                      <span className="pf-icon" aria-hidden="true">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="/"
                  className={`btn pricing-btn ${plan.dark ? 'pricing-btn-dark' : 'pricing-btn-light'}`}
                >
                  Get Started
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* ═══════ FAQ ═══════ */}
      <RevealSection className="section-wrapper faq-section" id="faq">
        <div className="section-inner section-center">
          <span className="section-tag">FAQ</span>
          <h2 className="section-heading">Frequently Asked Questions</h2>
          <p className="section-subtext">
            Everything you need to know about Olive and how it works.
          </p>
          <div className="faq-list">
            {faqData.map((item, i) => (
              <div key={i} className="faq-item">
                <button
                  className="faq-question"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  aria-expanded={openFaq === i}
                >
                  <span>{item.q}</span>
                  <FaqChevron open={openFaq === i} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      className="faq-answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <p>{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* ═══════ INDEPENDENT / CTA ═══════ */}
      <RevealSection className="section-wrapper independent-section">
        <div className="section-inner independent-inner">
          <div className="independent-badge">
            🛡️ 100% Independent
          </div>
          <h2 className="section-heading">
            We Don&apos;t Take Money From Food Brands. Ever.
          </h2>
          <p className="section-subtext" style={{ margin: '0 auto' }}>
            Unlike other apps, Olive is entirely funded by our members. Our ratings are unbiased, science-backed, and built for families — not advertisers.
          </p>
          <div className="cta-btn-group">
            <motion.a
              className="btn btn-primary"
              href="/"
              whileHover={{ y: -2, boxShadow: '0 10px 20px rgba(37, 65, 25, 0.24)' }}
            >
               Download for iOS
            </motion.a>
            <a className="btn btn-secondary" href="#features">
              Learn More
            </a>
          </div>
        </div>
      </RevealSection>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand-col">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 235 43"
                fill="none"
                style={{ width: 110, height: 'auto' }}
                aria-label="Olive"
                role="img"
              >
                <path d="M51.3794 22.8744C50.7456 22.6747 46.7038 24.7708 46.4888 25.6298C46.2737 26.4887 54.0113 42.1087 54.7547 42.4371C55.498 42.7654 58.468 42.7291 58.8188 42.4371C59.1695 42.145 67.2049 26.4956 66.9432 25.6298C66.6816 24.7638 62.7917 21.8492 61.5307 22.8744C60.2698 23.8996 56.4767 33.0691 56.4767 33.0691C56.4767 33.0691 52.0133 23.0741 51.3794 22.8744Z" fill="#fff" />
                <path fillRule="evenodd" clipRule="evenodd" d="M75.784 34.6549C74.9453 34.6396 74.1819 34.6257 73.5794 34.6257C73.5794 35.1707 73.8896 36.1295 76.0495 36.551C77.4942 36.8329 79.4763 36.2989 80.783 35.947C81.4298 35.7728 81.9112 35.643 82.0796 35.6792C82.5881 35.7881 84.9857 38.8758 84.1137 40.5468C83.2419 42.2178 73.325 44.361 69.4745 40.1109C65.624 35.8608 65.5514 30.4845 68.1668 26.852C70.7824 23.2194 73.979 22.7109 76.3402 22.7109C78.7012 22.7109 81.6239 23.0979 84.1137 26.2344C86.6036 29.3712 84.4095 34.1559 83.4599 34.4078C82.0959 34.7696 78.5345 34.7049 75.784 34.6549ZM73.5793 31.1021C73.7851 30.2787 74.6744 28.7733 76.558 28.632C78.9653 28.4514 78.709 30.1096 78.5748 30.9787C78.5681 31.0219 78.5616 31.0632 78.5559 31.1021H73.5793Z" fill="#fff" />
                <path d="M32.4408 13.3464C32.0595 12.6154 26.9215 13.2964 26.636 13.7735C26.3506 14.2505 27.3026 41.5301 27.4797 41.8046C27.657 42.079 37.0964 42.036 37.3851 41.8046C37.6739 41.5731 37.7469 36.9571 37.3851 36.5275C37.0234 36.0979 32.8783 36.1003 32.8783 36.1003C32.8783 36.1003 32.8219 14.0773 32.4408 13.3464Z" fill="#fff" />
                <path d="M44.7833 23.9464C43.9394 23.3245 39.7642 23.1024 38.9202 23.9464C38.0763 24.7903 38.3872 40.6473 38.9202 41.58C39.4532 42.5128 43.9394 42.2907 44.7833 41.58C45.6273 40.8693 45.6273 24.5682 44.7833 23.9464Z" fill="#fff" />
                <path d="M44.7833 14.607C43.9394 13.9851 39.7642 13.7631 38.9202 14.607C38.0763 15.4508 38.3872 19.8595 38.9202 20.7923C39.4532 21.725 43.9394 21.503 44.7833 20.7923C45.6273 20.0816 45.6273 15.2288 44.7833 14.607Z" fill="#fff" />
                <path d="M11.6445 7.9541C12.4104 9.37799 12.8738 10.4285 12.7638 12.2955" stroke="#B47E54" strokeWidth="1.74943" strokeLinecap="round" />
                <path d="M25.1663 27.0132C25.1663 35.8274 22.081 42.9728 12.5992 42.9728C3.1175 42.9728 0.0322266 35.8274 0.0322266 27.0132C0.0322266 18.1991 7.69597 12.3589 12.5992 12.3589C17.5025 12.3589 25.1663 18.1991 25.1663 27.0132Z" fill="#fff" />
                <path d="M25.1668 27.0132C25.1668 35.8272 22.0816 42.9726 12.5998 42.9726C8.59668 42.9726 5.73372 41.6989 3.76172 39.5639C6.2414 40.6582 9.69106 41.6785 13.4808 41.3384C17.2705 40.9983 23.0118 39.5639 25.1668 27.0132Z" fill="black" fillOpacity="0.17" />
                <path d="M22.2615 1.75041C21.7345 0.808721 17.9008 0.622276 15.7399 1.7504C13.5792 2.87853 12.5756 5.55323 12.7304 7.92803C13.9888 8.30191 15.5759 8.67554 18.2322 7.56102C20.8882 6.44651 22.6101 3.11565 22.2615 1.75041Z" fill="#fff" />
                <path d="M20.5462 2.678C20.721 2.20308 16.6358 6.00599 13.0654 7.26714C13.0654 7.26714 15.7484 6.79644 17.2876 5.70094C18.8267 4.60545 20.2372 3.5175 20.5462 2.678Z" fill="rgba(255,255,255,0.6)" />
                <path d="M5.94531 23.5363C5.94531 22.4632 6.81526 21.5933 7.8884 21.5933C8.96155 21.5933 9.83151 22.4632 9.83151 23.5363V24.0836C9.83151 25.1567 8.96155 26.0266 7.8884 26.0266C6.81526 26.0266 5.94531 25.1567 5.94531 24.0836V23.5363Z" fill="#253612" />
                <path d="M15.3652 23.5363C15.3652 22.4632 16.2351 21.5933 17.3083 21.5933C18.3814 21.5933 19.2514 22.4632 19.2514 23.5363V24.0836C19.2514 25.1567 18.3814 26.0266 17.3083 26.0266C16.2351 26.0266 15.3652 25.1567 15.3652 24.0836V23.5363Z" fill="#253612" />
                <path d="M11.168 25.903C11.4712 26.3679 11.9867 26.6672 12.6389 26.6672C13.4864 26.6672 13.8868 26.378 14.2133 25.8237" stroke="#253612" strokeWidth="0.728929" strokeLinecap="round" />
              </svg>
              <p>
                Your family&apos;s nutrition ally. Scan, analyze, and make safer food choices with confidence.
              </p>
            </div>

            <div className="footer-col">
              <h4>Product</h4>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="/">Download</a></li>
                <li><a href="#faq">FAQ</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Solutions</h4>
              <ul>
                <li><a href="/">Allergy Scanning</a></li>
                <li><a href="/">Gluten Free</a></li>
                <li><a href="/">Dairy Free</a></li>
                <li><a href="/">Ingredient Checking</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="/">About</a></li>
                <li><a href="/">Blog</a></li>
                <li><a href="/">Careers</a></li>
                <li><a href="/">Contact</a></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>&copy; {new Date().getFullYear()} Olive. All rights reserved.</span>
            <div className="footer-socials">
              <a href="/" aria-label="Twitter">𝕏</a>
              <a href="/" aria-label="Instagram">◐</a>
              <a href="/" aria-label="LinkedIn">in</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}

export default App
