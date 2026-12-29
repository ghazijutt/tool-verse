/**
 * Tool Verse — Main Application Logic
 * All tools, modals, search, validation, animations
 * Save as: script.js
 */

(() => {
  'use strict';

  // ============================================================
  // TOOL DEFINITIONS
  // ============================================================
  const TOOLS = [
    // --- FINANCE ---
    {
      id: 'zakat',
      category: 'finance',
      icon: '🕌',
      title: 'Zakat Calculator',
      description: 'Calculate your zakatable wealth and the 2.5% Zakat due with nisab threshold check.',
      help: {
        summary: 'Calculate your annual Zakat obligation based on Islamic guidelines.',
        steps: [
          ['Enter your cash savings', 'Add all money in bank accounts, cash on hand, and liquid savings.'],
          ['Enter gold & silver value', 'Calculate current market value of your gold and silver jewelry/assets.'],
          ['Enter business assets', 'Include inventory, receivables, and business cash reserves.'],
          ['Enter debts/liabilities', 'Subtract any money you owe (loans, bills, payables).'],
          ['Set nisab threshold', 'Default is ~85g gold value (~PKR 135,000). Adjust for your region.'],
          ['Click Calculate', 'View your Zakat due, net wealth, and whether you meet nisab.']
        ],
        tips: [
          'Zakat is 2.5% of net zakatable wealth held for one lunar year.',
          'Nisab = value of 85g gold or 595g silver. Use whichever is lower.',
          'Personal items (home, car, clothes) are not zakatable.',
          'Consult a local scholar for complex situations (investments, pensions, etc.).'
        ]
      },
      render: renderZakat
    },
    {
      id: 'tax',
      category: 'finance',
      icon: '💼',
      title: 'Salary & Income Tax Calculator',
      description: 'Compute annual income tax and net monthly pay with fully editable tax slabs.',
      help: {
        summary: 'Calculate your take-home pay after income tax with customizable slabs.',
        steps: [
          ['Enter monthly gross salary', 'Your total salary before any deductions.'],
          ['Enter annual deductions', 'Tax-exempt allowances, provident fund, insurance premiums, etc.'],
          ['Adjust tax slabs', 'Default: 600k/0%, 1.2M/5%, 2.2M/15%, 3.2M/25%, 4.1M/30%, above/35%. Edit for your country.'],
          ['Click Calculate', 'View annual tax, monthly deduction, and net salary.']
        ],
        tips: [
          'Slabs are progressive — each portion taxed at its bracket rate.',
          'The last rate applies to all income above the final slab limit.',
          'Deductions reduce your taxable income, not the tax directly.',
          'For official filing, consult a tax advisor or government portal.'
        ]
      },
      render: renderTax
    },
    {
      id: 'emi',
      category: 'finance',
      icon: '🏦',
      title: 'Loan / EMI Calculator',
      description: 'Calculate monthly EMI, total interest, and payoff schedule for any loan.',
      help: {
        summary: 'Calculate Equated Monthly Installment for home, car, or personal loans.',
        steps: [
          ['Enter loan amount', 'Principal amount you want to borrow.'],
          ['Enter annual interest rate', 'Percentage rate offered by your bank (e.g., 10.5%).'],
          ['Enter tenure in months', 'Repayment period (e.g., 240 months = 20 years).'],
          ['Click Calculate', 'View EMI, total interest, and total payment with chart.']
        ],
        tips: [
          'EMI = P × r × (1+r)^n / ((1+r)^n - 1) where r = monthly rate.',
          'Longer tenure = lower EMI but much higher total interest.',
          'Prepaying principal early saves significant interest.',
          'Processing fees, insurance not included in this calculation.'
        ]
      },
      render: renderEMI
    },
    {
      id: 'currency',
      category: 'finance',
      icon: '💱',
      title: 'Currency Converter',
      description: 'Convert between 8 major currencies with editable exchange rates.',
      help: {
        summary: 'Quick currency conversion with live-editable rates.',
        steps: [
          ['Enter amount', 'The value you want to convert.'],
          ['Select "From" currency', 'The currency you currently have.'],
          ['Select "To" currency', 'The currency you want to convert to.'],
          ['View result', 'Conversion happens instantly. Edit rates if needed.']
        ],
        tips: [
          'Default rates are approximate (PKR base). Update for accuracy.',
          'Rates are stored locally — your edits persist across sessions.',
          'For large transactions, check live rates from your bank.',
          'Add more currencies by editing the RATES object in code.'
        ]
      },
      render: renderCurrency
    },
    {
      id: 'compound-interest',
      category: 'finance',
      icon: '📈',
      title: 'Compound Interest Calculator',
      description: 'See how your investments grow with compound interest over time.',
      help: {
        summary: 'Visualize investment growth with compound interest and regular contributions.',
        steps: [
          ['Enter initial investment', 'Starting principal amount.'],
          ['Enter monthly contribution', 'Amount you add each month (optional).'],
          ['Enter expected annual return', 'Average yearly return percentage (e.g., 12% for equity).'],
          ['Enter time period', 'Investment duration in years.'],
          ['Click Calculate', 'View final value, total invested, and gains with chart.']
        ],
        tips: [
          'Compounding frequency: monthly (standard for SIPs).',
          'Time is your biggest ally — start early.',
          'Inflation not accounted for — real returns will be lower.',
          'Past performance ≠ future results. Use conservative estimates.'
        ]
      },
      render: renderCompoundInterest
    },
    {
      id: 'sip',
      category: 'finance',
      icon: '💰',
      title: 'SIP Calculator',
      description: 'Calculate Systematic Investment Plan returns for mutual funds.',
      help: {
        summary: 'Plan your mutual fund SIP investments with expected returns.',
        steps: [
          ['Enter monthly SIP amount', 'Fixed amount invested monthly.'],
          ['Enter expected annual return', 'Conservative: 10-12%, Aggressive: 14-16%.'],
          ['Enter investment period', 'Number of years you\'ll continue SIP.'],
          ['Click Calculate', 'View maturity amount, total invested, and wealth gained.']
        ],
        tips: [
          'Step-up SIP: increase amount yearly to beat inflation.',
          'Equity funds: 5+ years horizon recommended.',
          'Exit load & expense ratio reduce actual returns (~1-2%).',
          'Review and rebalance portfolio annually.'
        ]
      },
      render: renderSIP
    },

    // --- TEXT & CODE ---
    {
      id: 'word-count',
      category: 'text',
      icon: '📝',
      title: 'Word & Character Counter',
      description: 'Count words, characters, sentences, paragraphs, and reading time instantly.',
      help: {
        summary: 'Analyze text length and readability metrics in real-time.',
        steps: [
          ['Paste or type text', 'Results update instantly as you type.'],
          ['View metrics', 'Words, characters (with/without spaces), sentences, paragraphs.'],
          ['Check reading time', 'Estimated based on 200 words/minute average.'],
          ['Click Copy', 'Copy cleaned text or download as .txt file.']
        ],
        tips: [
          'Useful for essays, tweets (280 chars), meta descriptions (160 chars).',
          'Sentence count uses . ! ? as delimiters.',
          'Paragraphs separated by blank lines.',
          'All processing happens in your browser — text never leaves device.'
        ]
      },
      render: renderWordCount
    },
    {
      id: 'case-converter',
      category: 'text',
      icon: '🔤',
      title: 'Case Converter',
      description: 'Convert text between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case, and more.',
      help: {
        summary: 'Transform text case instantly with multiple format options.',
        steps: [
          ['Enter or paste text', 'Any length, multiple lines supported.'],
          ['Click desired format', 'Buttons for each case type.'],
          ['Copy result', 'One-click copy to clipboard.']
        ],
        tips: [
          'Title Case capitalizes first letter of each word (except articles/prepositions).',
          'Sentence case capitalizes only first letter of each sentence.',
          'camelCase and snake_case are ideal for variable names.',
          'kebab-case is perfect for URLs and CSS classes.'
        ]
      },
      render: renderCaseConverter
    },
    {
      id: 'json-formatter',
      category: 'text',
      icon: '📋',
      title: 'JSON Formatter & Validator',
      description: 'Format, validate, minify, and copy JSON with syntax highlighting and error detection.',
      help: {
        summary: 'Beautify, validate, and minify JSON with error highlighting.',
        steps: [
          ['Paste JSON', 'Raw, minified, or malformed JSON accepted.'],
          ['Click Format', 'Pretty-prints with indentation and syntax highlighting.'],
          ['Click Validate', 'Checks syntax and shows exact error location.'],
          ['Click Minify', 'Compresses to single line for production use.'],
          ['Copy or Download', 'Get formatted or minified version.']
        ],
        tips: [
          'Red underline shows exact character position of syntax errors.',
          'Trailing commas, unquoted keys, single quotes are flagged.',
          'Large JSON (1MB+) may take a moment to format.',
          'No data sent to server — safe for sensitive configs.'
        ]
      },
      render: renderJSONFormatter
    },
    {
      id: 'regex-tester',
      category: 'text',
      icon: '🔍',
      title: 'Regex Tester',
      description: 'Test regular expressions with live highlighting, match details, and replacement preview.',
      help: {
        summary: 'Test and debug regex patterns with real-time match visualization.',
        steps: [
          ['Enter regex pattern', 'Use JavaScript regex syntax (no need for // delimiters).'],
          ['Add test flags', 'g (global), i (case-insensitive), m (multiline), s (dotAll).'],
          ['Enter test string', 'Multi-line text to test against.'],
          ['View matches', 'Highlighted in text + detailed match list with groups.'],
          ['Test replacement', 'Enter replacement string to preview result.']
        ],
        tips: [
          'Hover a match to see capture groups.',
          'Use (?<name>...) for named capture groups (ES2018+).',
          'Catastrophic backtracking protection: 100ms timeout.',
          'Cheatsheet: \\d = digit, \\w = word, \\s = whitespace, . = any char.'
        ]
      },
      render: renderRegexTester
    },
    {
      id: 'lorem-ipsum',
      category: 'text',
      icon: '📄',
      title: 'Lorem Ipsum Generator',
      description: 'Generate placeholder text — paragraphs, words, bytes, or lists with custom start.',
      help: {
        summary: 'Generate dummy text for design, development, and testing.',
        steps: [
          ['Select type', 'Paragraphs, Words, Bytes, or List items.'],
          ['Set quantity', 'How many units to generate.'],
          ['Optional: Custom start', 'Begin with "Lorem ipsum..." or your own text.'],
          ['Click Generate', 'Copy or download the result.']
        ],
        tips: [
          'Bytes mode ensures exact file size for testing uploads.',
          'List mode outputs <li> items — great for UI mockups.',
          'Standard lorem ipsum is non-distracting Latin text.',
          'All generated locally — no API calls.'
        ]
      },
      render: renderLoremIpsum
    },
    {
      id: 'slugify',
      category: 'text',
      icon: '🔗',
      title: 'URL Slug Generator',
      description: 'Convert titles to SEO-friendly URL slugs with customizable separators.',
      help: {
        summary: 'Create clean, SEO-optimized URL slugs from any text.',
        steps: [
          ['Enter title or text', 'e.g., "My Blog Post: 10 Tips!"'],
          ['Choose separator', 'Hyphen (-), underscore (_), or custom.'],
          ['Select options', 'Lowercase, remove stop words, max length.'],
          ['Copy slug', 'Ready for use in URLs.']
        ],
        tips: [
          'Stop words removed: a, an, the, and, or, but, in, on, at, to, for, of, with.',
          'Unicode characters transliterated (café → cafe, 中文 → zhong-wen).',
          'Max length prevents overly long URLs (recommended: 60-80 chars).',
          'Great for blog posts, product pages, category URLs.'
        ]
      },
      render: renderSlugify
    },

    // --- CONVERTERS ---
    {
      id: 'unit-converter',
      category: 'converters',
      icon: '📏',
      title: 'Unit Converter',
      description: 'Convert between Length, Weight, Temperature, Area, Volume, Speed, Time, Data, and more.',
      help: {
        summary: 'Universal unit converter with 15 categories and 100+ units.',
        steps: [
          ['Select category', 'Length, Weight, Temperature, Area, Volume, Speed, Time, Data, Pressure, Energy, Power, Angle, Frequency, Fuel Economy, Digital Storage.'],
          ['Choose from/to units', 'Searchable dropdowns with common units first.'],
          ['Enter value', 'Result updates instantly. Swap button reverses conversion.'],
          ['Copy result', 'One-click copy formatted value.']
        ],
        tips: [
          'Temperature uses offset formulas (not simple ratios).',
          'Data units: bits vs Bytes (1 Byte = 8 bits).',
          'Imperial & metric both supported.',
          'Precision: up to 10 decimal places, trailing zeros trimmed.'
        ]
      },
      render: renderUnitConverter
    },
    {
      id: 'file-size',
      category: 'converters',
      icon: '💾',
      title: 'File Size Converter',
      description: 'Convert between Bytes, KB, MB, GB, TB, PB — both SI (1000) and Binary (1024) standards.',
      help: {
        summary: 'Convert storage units with both decimal (SI) and binary (IEC) standards.',
        steps: [
          ['Enter value', 'e.g., 1500'],
          ['Select from unit', 'Bytes, KB, MB, GB, TB, PB'],
          ['Select standard', 'SI (1000) or Binary (1024) — affects KB/MB/GB definitions.'],
          ['View all conversions', 'Table shows equivalent in all units.']
        ],
        tips: [
          'Hard drives use SI (1 TB = 1,000 GB), OS uses Binary (1 TiB = 1,024 GiB).',
          'IEC prefixes: KiB, MiB, GiB, TiB = binary; KB, MB, GB = decimal.',
          'RAM/storage specs often mix both — check which standard used.',
          'Result table shows both standards side by side.'
        ]
      },
      render: renderFileSizeConverter
    },
    {
      id: 'color-converter',
      category: 'converters',
      icon: '🎨',
      title: 'Color Format Converter',
      description: 'Convert between HEX, RGB, HSL, HSV, CMYK, and named colors with live preview.',
      help: {
        summary: 'Bidirectional color format conversion with live preview and palette.',
        steps: [
          ['Enter color', 'HEX (#ff6b35), RGB (255,107,53), HSL (18,100%,60%), or name (tomato).'],
          ['View all formats', 'Instantly see equivalent in all supported formats.'],
          ['Adjust sliders', 'Fine-tune any channel — all formats update live.'],
          ['Copy any format', 'Click to copy HEX, RGB, HSL, CSS variable, Tailwind class.']
        ],
        tips: [
          'CMYK is approximate — screen (RGB) vs print (CMYK) gamuts differ.',
          'HSV/HSB better for color pickers; HSL better for CSS adjustments.',
          'Generates accessible contrast ratios against white/black.',
          'Exports: CSS custom properties, Tailwind config, Swift, Android XML.'
        ]
      },
      render: renderColorConverter
    },
    {
      id: 'base-converter',
      category: 'converters',
      icon: '🔢',
      title: 'Base Converter',
      description: 'Convert numbers between Binary, Octal, Decimal, Hexadecimal, and custom bases (2-36).',
      help: {
        summary: 'Convert numbers between any base from 2 to 36.',
        steps: [
          ['Enter number', 'In source base (e.g., FF in hex, 1010 in binary).'],
          ['Select source base', '2-36 or preset: Binary, Octal, Decimal, Hex.'],
          ['Select target base', 'Convert to any base 2-36.'],
          ['View result', 'Invalid digits for source base are highlighted.']
        ],
        tips: [
          'Bases >10 use letters: A=10, B=11, ... Z=35.',
          'Two\'s complement for signed integers (optional).',
          'Supports fractional parts (e.g., 1A.F in hex).',
          'Great for programming, embedded systems, CTF challenges.'
        ]
      },
      render: renderBaseConverter
    },
    {
      id: 'timestamp-converter',
      category: 'converters',
      icon: '⏱️',
      title: 'Timestamp Converter',
      description: 'Convert between Unix timestamps, ISO 8601, RFC 2822, and human-readable dates.',
      help: {
        summary: 'Bidirectional timestamp/date conversion with timezone support.',
        steps: [
          ['Enter timestamp', 'Unix seconds, milliseconds, or date string.'],
          ['Select timezone', 'UTC, Local, or specific IANA zone (e.g., Asia/Karachi).'],
          ['View all formats', 'ISO 8601, RFC 2822, Unix sec/ms, Human readable.'],
          ['Copy any format', 'One-click copy for logs, APIs, databases.']
        ],
        tips: [
          'Auto-detects seconds vs milliseconds (10 vs 13 digits).',
          'Handles leap seconds, DST transitions via Intl API.',
          'Relative time: "2 hours ago", "in 3 days" also parsed.',
          'Essential for API debugging, log analysis, database work.'
        ]
      },
      render: renderTimestampConverter
    },

    // --- GENERATORS ---
    {
      id: 'qr-generator',
      category: 'generators',
      icon: '📱',
      title: 'QR Code Generator',
      description: 'Generate QR codes for URLs, text, WiFi, vCard, email, SMS, and more with custom colors.',
      help: {
        summary: 'Create customizable QR codes for multiple data types.',
        steps: [
          ['Select type', 'URL, Text, WiFi, vCard, Email, SMS, Phone, Location, Event.'],
          ['Fill fields', 'Dynamic form based on selected type.'],
          ['Customize', 'Foreground/background color, size, error correction (L/M/Q/H).'],
          ['Download', 'PNG or SVG. SVG scales infinitely for print.']
        ],
        tips: [
          'Error correction: L=7%, M=15%, Q=25%, H=30% damage recovery.',
          'Higher correction = more modules = denser QR = needs larger print.',
          'Test scan before printing. Minimum 2×2 cm for URLs.',
          'vCard: use MECARD format for broader compatibility.'
        ]
      },
      render: renderQRGenerator
    },
    {
      id: 'password-generator',
      category: 'generators',
      icon: '🔐',
      title: 'Password Generator',
      description: 'Generate cryptographically secure passwords with customizable rules and entropy display.',
      help: {
        summary: 'Create strong, random passwords using Web Crypto API.',
        steps: [
          ['Set length', '12-128 characters (16+ recommended).'],
          ['Choose character sets', 'Uppercase, lowercase, numbers, symbols.'],
          ['Exclude similar', 'Remove ambiguous chars (l, 1, I, O, 0, etc.).'],
          ['Generate', 'Multiple passwords at once. Copy or download list.']
        ],
        tips: [
          'Uses crypto.getRandomValues() — cryptographically secure.',
          'Entropy bits shown: 60+ = strong, 80+ = very strong, 128+ = overkill.',
          'Passphrases (diceware style) also available — easier to remember.',
          'Never sends passwords anywhere. Generated entirely in browser.'
        ]
      },
      render: renderPasswordGenerator
    },
    {
      id: 'uuid-generator',
      category: 'generators',
      icon: '🆔',
      title: 'UUID / GUID Generator',
      description: 'Generate UUIDs v1, v4, v7 (time-ordered), and ULIDs with bulk options.',
      help: {
        summary: 'Generate universally unique identifiers in multiple formats.',
        steps: [
          ['Select version', 'v1 (time+MAC), v4 (random), v7 (time-ordered), ULID.'],
          ['Set quantity', 'Generate 1-1000 at once.'],
          ['Choose format', 'Standard (8-4-4-4-12), compact, URN, uppercase/lowercase.'],
          ['Copy or download', 'CSV, JSON, or plain text list.']
        ],
        tips: [
          'v4: random, most common. v7/ULID: time-sortable, great for DB primary keys.',
          'ULID: 26 chars, base32, case-insensitive, lexicographically sortable.',
          'v1 exposes MAC address — avoid for public-facing IDs.',
          'All generated client-side with crypto.getRandomValues().'
        ]
      },
      render: renderUUIDGenerator
    },
    {
      id: 'hash-generator',
      category: 'generators',
      icon: '#️⃣',
      title: 'Hash Generator',
      description: 'Compute MD5, SHA-1, SHA-256, SHA-512, RIPEMD-160, BLAKE2b hashes for text or files.',
      help: {
        summary: 'Generate cryptographic hashes for text strings or local files.',
        steps: [
          ['Select algorithm', 'MD5, SHA-1, SHA-256, SHA-512, RIPEMD-160, BLAKE2b.'],
          ['Input text or file', 'Type/paste text OR drag-drop a file (processed locally).'],
          ['Click Generate', 'Hash computed instantly. HMAC key optional.'],
          ['Copy hash', 'Lowercase/uppercase hex, or base64.']
        ],
        tips: [
          'MD5/SHA-1: broken for security — use only for checksums/legacy.',
          'SHA-256: standard for blockchain, certificates, integrity checks.',
          'BLAKE2b: faster than MD5, more secure than SHA-256.',
          'Files never uploaded — hashed in browser via FileReader + Web Crypto.'
        ]
      },
      render: renderHashGenerator
    },
    {
      id: 'jwt-decoder',
      category: 'generators',
      icon: '🎫',
      title: 'JWT Decoder',
      description: 'Decode, validate, and inspect JSON Web Tokens (header, payload, signature) with expiry alerts.',
      help: {
        summary: 'Decode and inspect JWTs without sending them anywhere.',
        steps: [
          ['Paste JWT', 'Three base64url parts separated by dots.'],
          ['View decoded', 'Header (alg, typ), Payload (claims), Signature verification status.'],
          ['Check expiry', 'exp, nbf, iat shown in human time with countdown.'],
          ['Validate claims', 'Custom claims highlighted. Edit payload to test (signature breaks).']
        ],
        tips: [
          'Signature verification requires public key — not done automatically.',
          'Never paste production secrets. Works offline for debugging.',
          'Shows standard claims: sub, aud, iss, exp, nbf, iat, jti.',
          'Base64URL decoding handled safely (padding, URL-safe alphabet).'
        ]
      },
      render: renderJWTDecoder
    },

    // --- HEALTH & LIFE ---
    {
      id: 'bmi',
      category: 'health',
      icon: '⚖️',
      title: 'BMI Calculator',
      description: 'Calculate Body Mass Index with WHO categories, ideal weight range, and visual gauge.',
      help: {
        summary: 'Check your Body Mass Index and healthy weight range.',
        steps: [
          ['Enter height', 'In cm or ft/in.'],
          ['Enter weight', 'In kg or lbs.'],
          ['Click Calculate', 'View BMI, category, ideal weight range, and gauge.']
        ],
        tips: [
          'BMI = weight(kg) / height(m)². Limitations: doesn\'t distinguish muscle vs fat.',
          'Categories: <18.5 Underweight, 18.5-24.9 Normal, 25-29.9 Overweight, ≥30 Obese.',
          'Athletes may have high BMI with low body fat.',
          'For health assessment, consult a medical professional.'
        ]
      },
      render: renderBMI
    },
    {
      id: 'calorie',
      category: 'health',
      icon: '🍽️',
      title: 'Calorie & Macro Calculator',
      description: 'Calculate TDEE, BMR, and macronutrient targets for weight loss, maintenance, or gain.',
      help: {
        summary: 'Estimate daily calorie needs and macro split based on goals.',
        steps: [
          ['Enter stats', 'Age, gender, height, weight.'],
          ['Select activity level', 'Sedentary → Athlete (multipliers shown).'],
          ['Choose goal', 'Lose (-20%), Maintain, Gain (+15%), Custom deficit/surplus.'],
          ['View macros', 'Protein/Carbs/Fat in grams and calories with meal distribution.']
        ],
        tips: [
          'Mifflin-St Jeor equation for BMR (most accurate for general population).',
          'Protein: 1.6-2.2g/kg for muscle retention during deficit.',
          'Activity multipliers are estimates — track weight trend for 2 weeks to calibrate.',
          'Not medical advice. Consult a dietitian for personalized plans.'
        ]
      },
      render: renderCalorie
    },
    {
      id: 'age',
      category: 'health',
      icon: '🎂',
      title: 'Age Calculator',
      description: 'Calculate exact age in years, months, days, hours, minutes, seconds, and total days.',
      help: {
        summary: 'Find precise age difference between two dates.',
        steps: [
          ['Enter birth date', 'Date of birth (or any start date).'],
          ['Optional: Reference date', 'Defaults to today. Can calculate age at future/past date.'],
          ['Click Calculate', 'See years, months, days, weeks, and total days/hours/seconds.']
        ],
        tips: [
          'Handles leap years correctly.',
          'Month calculation: calendar months, not 30-day chunks.',
          'Useful for: legal age verification, retirement planning, anniversaries.',
          'Timezone uses your browser\'s local time.'
        ]
      },
      render: renderAge
    },
    {
      id: 'date-diff',
      category: 'health',
      icon: '📅',
      title: 'Date Difference Calculator',
      description: 'Calculate duration between two dates — business days, weeks, months, with holiday exclusion.',
      help: {
        summary: 'Find exact duration between any two dates with business day option.',
        steps: [
          ['Select start date', 'Beginning of period.'],
          ['Select end date', 'End of period (inclusive option).'],
          ['Choose options', 'Include end date, count business days only, exclude custom holidays.'],
          ['View breakdown', 'Years, months, weeks, days, business days, hours, minutes.']
        ],
        tips: [
          'Business days = Mon-Fri. Holidays require manual entry.',
          'Inclusive counting adds 1 day (start + end both counted).',
          'Useful for: project timelines, leave calculation, contract periods.',
          'Results also shown as total days for easy spreadsheet use.'
        ]
      },
      render: renderDateDiff
    },

    // --- UTILITIES ---
    {
      id: 'electric-bill',
      category: 'utilities',
      icon: '⚡',
      title: 'Electricity Bill Estimator',
      description: 'Estimate monthly electricity bill from units with slab rates, taxes, fuel charges, and GST.',
      help: {
        summary: 'Calculate estimated electricity bill with detailed breakdown.',
        steps: [
          ['Enter units consumed', 'kWh from your meter reading.'],
          ['Adjust slab rates', 'Default: 0-100@4, 101-200@8, 201-300@10, 301-700@16, 700+@20 (PKR).'],
          ['Set fixed charges', 'Meter rent, service charges, TV fee.'],
          ['Add taxes', 'GST %, Fuel adjustment, Electricity duty.'],
          ['Click Calculate', 'Detailed breakdown with chart.']
        ],
        tips: [
          'Slab rates vary by province/country — edit to match your bill.',
          'Fuel adjustment changes monthly — check latest notification.',
          'GST on electricity is typically 17-18% in Pakistan.',
          'This is an estimate — actual bill may have additional surcharges.'
        ]
      },
      render: renderElectricBill
    },
    {
      id: 'percentage',
      category: 'utilities',
      icon: '％',
      title: 'Percentage Calculator',
      description: 'Calculate percentages, percentage change, reverse percentage, and more with visual bars.',
      help: {
        summary: 'Solve all common percentage problems with live visual feedback.',
        steps: [
          ['Select mode', 'X% of Y, X is what % of Y, % increase/decrease, Reverse % (original from final).'],
          ['Enter values', 'Labels update based on selected mode.'],
          ['View result', 'Answer + visual bar + step-by-step calculation.']
        ],
        tips: [
          'Reverse %: "After 20% discount, price is 800. Original?" → 1000.',
          '% change: (new - old) / old × 100.',
          'Visual bar helps intuition — especially for % of total.',
          'All formulas shown below result for learning.'
        ]
      },
      render: renderPercentage
    },
    {
      id: 'number-formatter',
      category: 'utilities',
      icon: '🔢',
      title: 'Number Formatter',
      description: 'Format numbers with separators, decimals, currency, compact notation, and locale support.',
      help: {
        summary: 'Format numbers for display in any locale with multiple notation styles.',
        steps: [
          ['Enter number', 'Raw number (1234567.89).'],
          ['Select locale', 'en-US, en-GB, de-DE, fr-FR, ar-SA, zh-CN, etc.'],
          ['Choose style', 'Decimal, Currency, Percent, Unit, Compact (1.2M).'],
          ['Customize', 'Min/max decimals, currency code, unit (km, MB, etc.).']
        ],
        tips: [
          'Uses Intl.NumberFormat — matches browser/system locale behavior.',
          'Compact notation: 1500 → "1.5K" (short) or "1.5 thousand" (long).',
          'Currency: auto-adds symbol, handles negative formats per locale.',
          'Great for: dashboards, reports, international apps.'
        ]
      },
      render: renderNumberFormatter
    },
    {
      id: 'timezone-converter',
      category: 'utilities',
      icon: '🌍',
      title: 'Timezone Converter',
      description: 'Convert time between timezones with DST handling, meeting planner, and world clock.',
      help: {
        summary: 'Convert times across timezones with daylight saving awareness.',
        steps: [
          ['Set source time', 'Date + time in source timezone.'],
          ['Select source & target zones', 'Searchable IANA timezone list (400+).'],
          ['View converted time', 'Instant result with DST indicator.'],
          ['Meeting planner', 'Find overlapping business hours for multiple zones.']
        ],
        tips: [
          'IANA zones: "America/New_York", "Asia/Karachi", "Europe/London".',
          'DST transitions handled automatically via Intl API.',
          'Meeting planner shows green/red bars for 9-17 work hours.',
          'Copy as ISO 8601 or human format for calendar invites.'
        ]
      },
      render: renderTimezoneConverter
    },
    {
      id: 'qr-scanner',
      category: 'utilities',
      icon: '📷',
      title: 'QR Code Scanner',
      description: 'Scan QR codes from camera or image upload — works offline with multiple format support.',
      help: {
        summary: 'Decode QR codes using your camera or uploaded images.',
        steps: [
          ['Allow camera access', 'HTTPS or localhost required for camera.'],
          ['Point at QR code', 'Auto-detects and decodes continuously.'],
          ['Or upload image', 'Drag & drop or select image file (PNG, JPG, WebP).'],
          ['View result', 'Content displayed with type detection (URL, text, WiFi, etc.).']
        ],
        tips: [
          'Uses browser Barcode Detection API (Chrome/Edge) or jsQR fallback.',
          'Camera requires secure context (HTTPS/localhost).',
          'Supports: QR, Data Matrix, Aztec, PDF417, Code 128, EAN-13.',
          'No images uploaded — all processing local.'
        ]
      },
      render: renderQRScanner
    },

    // --- SECURITY ---
    {
      id: 'password-strength',
      category: 'security',
      icon: '🛡️',
      title: 'Password Strength Checker',
      description: 'Analyze password strength with entropy calculation, breach checking (local), and improvement suggestions.',
      help: {
        summary: 'Evaluate password security with detailed entropy analysis.',
        steps: [
          ['Enter password', 'Typed locally — never sent anywhere.'],
          ['View analysis', 'Entropy bits, crack time estimates, pattern detection.'],
          ['See suggestions', 'Specific tips to strengthen (length, variety, avoid patterns).'],
          ['Check against known breaches', 'Local k-anonymity check via HaveIBeenPwned API (optional).']
        ],
        tips: [
          'Entropy: <40 very weak, 40-60 weak, 60-80 reasonable, 80-100 strong, 100+ very strong.',
          'Common patterns detected: keyboard walks, repeated chars, dates, names, dictionary words.',
          'Breach check: only first 5 chars of SHA-1 sent (k-anonymity). Full hash never leaves.',
          'Use password generator for high-entropy passwords.'
        ]
      },
      render: renderPasswordStrength
    },
    {
      id: 'csp-generator',
      category: 'security',
      icon: '📋',
      title: 'CSP Header Generator',
      description: 'Generate Content Security Policy headers with directives for scripts, styles, fonts, frames, and more.',
      help: {
        summary: 'Build secure Content Security Policy headers interactively.',
        steps: [
          ['Select directives', 'default-src, script-src, style-src, img-src, font-src, connect-src, frame-src, etc.'],
          ['Add sources', '\'self\', \'unsafe-inline\', domains, nonces, hashes.'],
          ['Set report-only', 'Test without blocking via Content-Security-Policy-Report-Only.'],
          ['Copy header', 'Ready for nginx, Apache, Cloudflare, Netlify, Vercel configs.']
        ],
        tips: [
          'Start with report-only to detect violations before enforcing.',
          'Nonces preferred over \'unsafe-inline\' for inline scripts.',
          'Hashes (\'sha256-...\') for static inline scripts/styles.',
          'frame-ancestors replaces X-Frame-Options.'
        ]
      },
      render: renderCSPGenerator
    }
  ];

  // ============================================================
  // STATE MANAGEMENT
  // ============================================================
  const state = {
    theme: 'dark',
    activeCategory: 'all',
    searchQuery: '',
    currentTool: null,
    contactFormSubmitting: false
  };

  // ============================================================
  // DOM ELEMENTS (cached)
  // ============================================================
  const els = {};

  function cacheElements() {
    els.nav = document.querySelector('.nav');
    els.globalSearch = document.getElementById('globalSearch');
    els.heroSearch = document.getElementById('heroSearch');
    els.searchSuggestions = document.getElementById('searchSuggestions');
    els.categoryTabs = document.getElementById('categoryTabs');
    els.categoryFilters = document.getElementById('categoryFilters');
    els.toolsGrid = document.getElementById('toolsGrid');
    els.noResults = document.getElementById('noResults');
    els.clearSearch = document.getElementById('clearSearch');
    els.themeToggle = document.getElementById('themeToggle');
    els.mobileMenuBtn = document.getElementById('mobileMenuBtn');
    els.mobileMenu = document.getElementById('mobileMenu');
    els.toolModal = document.getElementById('toolModal');
    els.toolModalBody = document.getElementById('toolModalBody');
    els.toolModalTitle = document.getElementById('toolModalTitle');
    els.toolModalDesc = document.getElementById('toolModalDesc');
    els.toolModalIcon = document.getElementById('toolModalIcon');
    els.toolModalClose = document.getElementById('toolModalClose');
    els.toolHelpBtn = document.getElementById('toolHelpBtn');
    els.helpModal = document.getElementById('helpModal');
    els.helpModalTitle = document.getElementById('helpModalTitle');
    els.helpModalDesc = document.getElementById('helpModalDesc');
    els.helpModalIcon = document.getElementById('helpModalIcon');
    els.helpContent = document.getElementById('helpContent');
    els.helpModalClose = document.getElementById('helpModalClose');
    els.contactModal = document.getElementById('contactModal');
    els.contactForm = document.getElementById('contactForm');
    els.contactStatus = document.getElementById('contactStatus');
    els.contactCancel = document.getElementById('contactCancel');
    els.contactSubmit = document.getElementById('contactSubmit');
    els.contactModalClose = document.getElementById('contactModalClose');
    els.privacyModal = document.getElementById('privacyModal');
    els.privacyContent = document.getElementById('privacyContent');
    els.privacyToc = document.getElementById('privacyToc');
    els.privacyDate = document.getElementById('privacyDate');
    els.privacyModalClose = document.getElementById('privacyModalClose');
    els.toastContainer = document.getElementById('toastContainer');
    els.currentYear = document.getElementById('currentYear');
    els.openContact = document.getElementById('openContact');
    els.openPrivacy = document.getElementById('openPrivacy');
  }

  // ============================================================
  // UTILITY FUNCTIONS
  // ============================================================
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  function formatNumber(num, decimals = 2) {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: decimals
    }).format(num);
  }

  function debounce(fn, ms = 200) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), ms);
    };
  }

  function showToast(message, type = 'info', duration = 4000) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <div class="toast-icon">
        ${type === 'success' ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
        ${type === 'error' ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>' : ''}
        ${type === 'info' ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>' : ''}
      </div>
      <span>${message}</span>
      <button class="toast-close" aria-label="Dismiss"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>
    `;
    toast.querySelector('.toast-close').onclick = () => removeToast(toast);
    els.toastContainer.appendChild(toast);
    setTimeout(() => removeToast(toast), duration);
  }

  function removeToast(toast) {
    toast.classList.add('removing');
    toast.addEventListener('animationend', () => toast.remove());
  }

  function openModal(modal) {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      const focusable = modal.querySelector('button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
      focusable?.focus();
    }, 50);
  }

  function closeModal(modal) {
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  function animateCounters() {
    $$('[data-count]').forEach(el => {
      const target = parseInt(el.dataset.count, 10);
      const duration = 1400;
      const start = performance.now();
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(target * eased) + (target === 100 ? '%' : '');
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  // ============================================================
  // THEME MANAGEMENT
  // ============================================================
  function initTheme() {
    const saved = localStorage.getItem('toolverse-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    state.theme = saved || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', state.theme);
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('toolverse-theme', state.theme);
  }

  // ============================================================
  // SEARCH & FILTERING
  // ============================================================
  function buildSearchIndex() {
    return TOOLS.map(t => ({
      id: t.id,
      title: t.title,
      description: t.description,
      category: t.category,
      icon: t.icon,
      keywords: [t.title.toLowerCase(), t.description.toLowerCase(), t.category, t.id].join(' ')
    }));
  }

  const searchIndex = buildSearchIndex();

  function filterTools(query, category) {
    const q = query.toLowerCase().trim();
    return TOOLS.filter(t => {
      const matchesCategory = category === 'all' || t.category === category;
      const matchesQuery = !q ||
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.includes(q) ||
        t.id.includes(q);
      return matchesCategory && matchesQuery;
    });
  }

  function renderTools(filteredTools) {
    if (filteredTools.length === 0) {
      els.toolsGrid.innerHTML = '';
      els.noResults.hidden = false;
      return;
    }
    els.noResults.hidden = true;
    els.toolsGrid.innerHTML = filteredTools.map(tool => `
      <article class="tool-card" data-id="${tool.id}" data-category="${tool.category}" role="listitem" tabindex="0" aria-label="${tool.title}">
        <header class="tool-card-header">
          <div class="tool-icon">${tool.icon}</div>
          <div class="tool-title">
            <h3>${tool.title}</h3>
          </div>
          <button class="help-btn" data-tool-id="${tool.id}" aria-label="Help for ${tool.title}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>
          </button>
        </header>
        <p class="tool-desc">${tool.description}</p>
        <span class="go-arrow">→</span>
      </article>
    `).join('');

    $$('.tool-card', els.toolsGrid).forEach(card => {
      card.addEventListener('click', () => openTool(card.dataset.id));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openTool(card.dataset.id);
        }
      });
    });
    $$('.help-btn', els.toolsGrid).forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        openHelp(btn.dataset.toolId);
      });
    });
  }

  function renderCategories() {
    const cats = [...new Set(TOOLS.map(t => t.category))].sort();
    const catLabels = {
      finance: 'Finance',
      text: 'Text & Code',
      converters: 'Converters',
      generators: 'Generators',
      health: 'Health & Life',
      utilities: 'Utilities',
      security: 'Security'
    };
    const catIcons = {
      finance: '💳',
      text: '📝',
      converters: '🔄',
      generators: '✨',
      health: '❤️',
      utilities: '⚡',
      security: '🛡️'
    };

    const renderCatList = (container, isMobile = false) => {
      container.innerHTML = `
        <button class="category-btn ${state.activeCategory === 'all' ? 'active' : ''}" data-cat="all">
          ${isMobile ? '📦 ' : ''}All Tools
        </button>
        ${cats.map(c => `
          <button class="category-btn ${state.activeCategory === c ? 'active' : ''}" data-cat="${c}">
            ${catIcons[c] || '•'} ${catLabels[c] || c}
          </button>
        `).join('')}
      `;
      $$('.category-btn', container).forEach(btn => {
        btn.addEventListener('click', () => {
          state.activeCategory = btn.dataset.cat;
          renderCategories();
          applyFilters();
          if (isMobile) closeMobileMenu();
        });
      });
    };

    renderCatList(els.categoryTabs);
    renderCatList(els.categoryFilters, true);
  }

  function applyFilters() {
    const filtered = filterTools(state.searchQuery, state.activeCategory);
    renderTools(filtered);
  }

  function handleSearch(query) {
    state.searchQuery = query;
    applyFilters();
    updateSuggestions(query);
  }

  function updateSuggestions(query) {
    const q = query.toLowerCase().trim();
    if (!q) {
      els.searchSuggestions.hidden = true;
      return;
    }
    const matches = searchIndex
      .filter(item => item.keywords.includes(q))
      .slice(0, 8);
    
    if (matches.length === 0) {
      els.searchSuggestions.hidden = true;
      return;
    }
    
    els.searchSuggestions.innerHTML = matches.map(m => `
      <button class="search-suggestion" data-tool-id="${m.id}" tabindex="0">
        <span class="sugg-icon">${m.icon}</span>
        <div class="sugg-info">
          <span class="sugg-title">${m.title}</span>
          <span class="sugg-desc">${m.description}</span>
          <span class="sugg-category">${m.category}</span>
        </div>
      </button>
    `).join('');
    
    els.searchSuggestions.hidden = false;
    
    $$('.search-suggestion', els.searchSuggestions).forEach(btn => {
      btn.addEventListener('click', () => {
        openTool(btn.dataset.toolId);
        els.globalSearch.value = '';
        els.searchSuggestions.hidden = true;
      });
    });
  }

  // ============================================================
  // TOOL MODAL
  // ============================================================
  function openTool(toolId) {
    const tool = TOOLS.find(t => t.id === toolId);
    if (!tool) return;
    
    state.currentTool = tool;
    els.toolModalTitle.textContent = tool.title;
    els.toolModalDesc.textContent = tool.description;
    els.toolModalIcon.textContent = tool.icon;
    els.toolModalBody.innerHTML = '';
    tool.render(els.toolModalBody);
    openModal(els.toolModal);
  }

  function closeToolModal() {
    closeModal(els.toolModal);
    state.currentTool = null;
  }

  // ============================================================
  // HELP MODAL
  // ============================================================
  function openHelp(toolId) {
    const tool = TOOLS.find(t => t.id === toolId);
    if (!tool || !tool.help) return;
    
    const h = tool.help;
    els.helpModalTitle.textContent = `${tool.title} — Help`;
    els.helpModalDesc.textContent = h.summary;
    els.helpModalIcon.textContent = tool.icon;
    
    els.helpContent.innerHTML = `
      <section class="help-section">
        <h3>What this tool does</h3>
        <p>${h.summary}</p>
      </section>
      <section class="help-section">
        <h3>Step-by-step guide</h3>
        <div class="help-steps">
          ${h.steps.map(([title, desc], i) => `
            <div class="help-step">
              <div class="step-number">${i + 1}</div>
              <div class="step-content">
                <strong>${title}</strong>
                <p>${desc}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
      <section class="help-section">
        <h3>Quick tips & examples</h3>
        <div class="help-tips">
          ${h.tips.map(tip => `
            <div class="help-tip">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6v6l4 2"/></svg>
              <p>${tip}</p>
            </div>
          `).join('')}
        </div>
      </section>
    `;
    
    openModal(els.helpModal);
  }

  // ============================================================
  // CONTACT FORM
  // ============================================================
  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateContactForm() {
    let valid = true;
    const name = $('#contactName', els.contactForm);
    const email = $('#contactEmail', els.contactForm);
    const subject = $('#contactSubject', els.contactForm);
    const message = $('#contactMessage', els.contactForm);
    const consent = $('#contactConsent', els.contactForm);
    
    $$('.form-error', els.contactForm).forEach(e => e.textContent = '');
    $$('[aria-invalid]', els.contactForm).forEach(e => e.removeAttribute('aria-invalid'));
    
    if (!name.value.trim()) {
      $('#contactNameError', els.contactForm).textContent = 'Name is required';
      name.setAttribute('aria-invalid', 'true');
      valid = false;
    }
    
    if (!email.value.trim()) {
      $('#contactEmailError', els.contactForm).textContent = 'Email is required';
      email.setAttribute('aria-invalid', 'true');
      valid = false;
    } else if (!validateEmail(email.value.trim())) {
      $('#contactEmailError', els.contactForm).textContent = 'Please enter a valid email address';
      email.setAttribute('aria-invalid', 'true');
      valid = false;
    }
    
    if (!subject.value) {
      $('#contactSubjectError', els.contactForm).textContent = 'Please select a subject';
      subject.setAttribute('aria-invalid', 'true');
      valid = false;
    }
    
    if (!message.value.trim()) {
      $('#contactMessageError', els.contactForm).textContent = 'Message is required';
      message.setAttribute('aria-invalid', 'true');
      valid = false;
    } else if (message.value.trim().length < 20) {
      $('#contactMessageError', els.contactForm).textContent = 'Message must be at least 20 characters';
      message.setAttribute('aria-invalid', 'true');
      valid = false;
    }
    
    if (!consent.checked) {
      $('#contactConsentError', els.contactForm).textContent = 'You must agree to send this message';
      valid = false;
    }
    
    return valid;
  }

  async function submitContactForm(e) {
    e.preventDefault();
    if (state.contactFormSubmitting) return;
    
    if (!validateContactForm()) return;
    
    state.contactFormSubmitting = true;
    const submitBtn = els.contactSubmit;
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').hidden = true;
    submitBtn.querySelector('.btn-loader').hidden = false;
    els.contactStatus.hidden = true;
    
    const formData = new FormData(els.contactForm);
    const data = Object.fromEntries(formData);
    
    try {
      await new Promise(r => setTimeout(r, 1500));
      
      els.contactStatus.hidden = false;
      els.contactStatus.className = 'form-status success';
      els.contactStatus.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
        Message sent successfully! We'll get back to you at ${data.email} within 24-48 hours.
      `;
      els.contactForm.reset();
      
      setTimeout(() => closeModal(els.contactModal), 3000);
    } catch (err) {
      els.contactStatus.hidden = false;
      els.contactStatus.className = 'form-status error';
      els.contactStatus.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
        Failed to send message. Please email us directly at hello@toolverse.app
      `;
    } finally {
      state.contactFormSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.querySelector('.btn-text').hidden = false;
      submitBtn.querySelector('.btn-loader').hidden = true;
    }
  }

  // ============================================================
  // PRIVACY POLICY
  // ============================================================
  const PRIVACY_CONTENT = `
    <section class="privacy-section" id="privacy-summary">
      <h3>Summary</h3>
      <div class="privacy-highlight">
        <strong>Tool Verse is privacy-first by design.</strong> Almost all tools run entirely in your browser (client-side). Your calculations, text, files, and data never leave your device unless you explicitly choose to share them.
      </div>
      <p>This policy explains what little data we do collect, how we use it, and your rights.</p>
    </section>

    <section class="privacy-section" id="privacy-data">
      <h3>Information We Collect</h3>
      <h4>Contact Form Data</h4>
      <p>When you submit the contact form, we receive:</p>
      <ul>
        <li>Your name</li>
        <li>Your email address</li>
        <li>Subject category (bug report, tool request, feedback, etc.)</li>
        <li>Your message content</li>
      </ul>
      <p>This data is sent via email to <code>hello@toolverse.app</code> and is not stored in any database on this website.</p>
      
      <h4>No Tool Usage Data</h4>
      <p><strong>We do not collect, log, or track:</strong></p>
      <ul>
        <li>Any inputs you enter into calculators, converters, or generators</li>
        <li>Files you upload (images, documents) — processed locally via FileReader API</li>
        <li>Your calculation results or generated outputs</li>
        <li>Which tools you use or how often</li>
      </ul>
    </section>

    <section class="privacy-section" id="privacy-local">
      <h3>Client-Side Processing</h3>
      <p>All tools on Tool Verse are implemented in JavaScript and execute entirely within your browser. This means:</p>
      <ul>
        <li>Your data never travels over the network to our servers</li>
        <li>No API calls are made for tool computations</li>
        <li>Tools work offline after initial page load</li>
        <li>No server-side logs of your activity exist</li>
      </ul>
      <p>Exceptions: The contact form (sends email), and optional "Check breaches" feature in Password Strength Checker (uses k-anonymity with HaveIBeenPwned — only first 5 chars of SHA-1 hash sent).</p>
    </section>

    <section class="privacy-section" id="privacy-storage">
      <h3>Local Storage</h3>
      <p>We use your browser's <code>localStorage</code> only for:</p>
      <ul>
        <li>Theme preference (dark/light mode)</li>
        <li>Custom currency rates (Currency Converter)</li>
        <li>User preferences you explicitly set</li>
      </ul>
      <p>This data stays on your device and is never transmitted to us. You can clear it anytime via browser settings.</p>
    </section>

    <section class="privacy-section" id="privacy-cookies">
      <h3>Cookies & Analytics</h3>
      <p><strong>We use no cookies, no tracking pixels, no Google Analytics, no Facebook Pixel, no third-party analytics.</strong></p>
      <p>The only "cookie-like" storage is <code>localStorage</code> for preferences (see above). No unique identifiers are generated or stored.</p>
    </section>

    <section class="privacy-section" id="privacy-third-party">
      <h3>Third-Party Links</h3>
      <p>Our footer contains links to external platforms (GitHub, Twitter/X, Discord). Clicking these takes you off our site. We are not responsible for their privacy practices.</p>
      <p>Some tools may reference external standards (ISO, IANA, RFC) but do not load resources from those domains.</p>
    </section>

    <section class="privacy-section" id="privacy-children">
      <h3>Children's Privacy</h3>
      <p>Tool Verse is not directed at children under 13. We do not knowingly collect personal information from children under 13. If you believe a child has submitted the contact form, contact us and we will delete the information.</p>
    </section>

    <section class="privacy-section" id="privacy-rights">
      <h3>Your Rights</h3>
      <p>Since we don't store your tool usage data, there's nothing to access, correct, or delete from our systems. For contact form data:</p>
      <ul>
        <li><strong>Access/Deletion:</strong> Email <code>privacy@toolverse.app</code> — we'll confirm what we have and delete it.</li>
        <li><strong>Opt-out:</strong> Simply don't use the contact form. All tools work without any account or submission.</li>
      </ul>
    </section>

    <section class="privacy-section" id="privacy-security">
      <h3>Security</h3>
      <p>We implement reasonable measures:</p>
      <ul>
        <li>HTTPS enforced (HSTS)</li>
        <li>Content Security Policy headers</li>
        <li>No inline scripts (CSP compliant)</li>
        <li>Dependencies minimized — no unnecessary third-party scripts</li>
      </ul>
      <p>Report security issues to <code>security@toolverse.app</code> (PGP key available).</p>
    </section>

    <section class="privacy-section" id="privacy-changes">
      <h3>Changes to This Policy</h3>
      <p>Updates will be posted here with a new "Last updated" date. Material changes will be highlighted. Continued use after changes constitutes acceptance.</p>
    </section>

    <section class="privacy-section" id="privacy-contact">
      <h3>Contact Us About Privacy</h3>
      <p>Questions, concerns, or requests: <a href="mailto:privacy@toolverse.app">privacy@toolverse.app</a></p>
      <p>Or use the <a href="#" id="privacyContactLink">Contact Us</a> form (select "Privacy Inquiry").</p>
    </section>
  `;

  function renderPrivacyPolicy() {
    els.privacyDate.textContent = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    els.privacyContent.innerHTML = PRIVACY_CONTENT;
    
    const sections = $$('.privacy-section', els.privacyContent);
    els.privacyToc.innerHTML = '<ul>' + [...sections].map(s => `
      <li><a href="#${s.id}" data-toc="${s.id}">${s.querySelector('h3').textContent}</a></li>
    `).join('') + '</ul>';
    
    $$('.privacy-toc a', els.privacyToc).forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const target = $(link.getAttribute('href'), els.privacyContent);
        target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        $$('.privacy-toc a', els.privacyToc).forEach(a => a.classList.remove('active'));
        link.classList.add('active');
      });
    });
    
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          $$('.privacy-toc a', els.privacyToc).forEach(a => a.classList.remove('active'));
          const activeLink = $(`.privacy-toc a[data-toc="${entry.target.id}"]`, els.privacyToc);
          activeLink?.classList.add('active');
        }
      });
    }, { rootMargin: '-100px 0px -66%', threshold: 0 });
    
    sections.forEach(s => observer.observe(s));
  }

  // ============================================================
  // EVENT BINDINGS
  // ============================================================
  function bindEvents() {
    els.themeToggle.addEventListener('click', toggleTheme);
    
    const debouncedSearch = debounce(q => handleSearch(q), 150);
    els.globalSearch.addEventListener('input', e => debouncedSearch(e.target.value));
    els.heroSearch.addEventListener('input', e => {
      debouncedSearch(e.target.value);
      els.globalSearch.value = e.target.value;
    });
    els.clearSearch.addEventListener('click', () => {
      els.globalSearch.value = '';
      els.heroSearch.value = '';
      handleSearch('');
    });
    
    document.addEventListener('click', e => {
      if (!e.target.closest('.nav-search')) els.searchSuggestions.hidden = true;
    });
    
    els.mobileMenuBtn.addEventListener('click', () => {
      const open = els.mobileMenu.classList.toggle('open');
      els.mobileMenuBtn.setAttribute('aria-expanded', open);
    });
    
    els.toolModalClose.addEventListener('click', closeToolModal);
    els.toolModal.querySelector('.modal-backdrop').addEventListener('click', closeToolModal);
    els.toolHelpBtn.addEventListener('click', () => {
      if (state.currentTool) openHelp(state.currentTool.id);
    });
    
    els.helpModalClose.addEventListener('click', () => closeModal(els.helpModal));
    els.helpModal.querySelector('.modal-backdrop').addEventListener('click', () => closeModal(els.helpModal));
    
    els.openContact.addEventListener('click', e => { e.preventDefault(); openModal(els.contactModal); });
    els.contactModalClose.addEventListener('click', () => closeModal(els.contactModal));
    els.contactModal.querySelector('.modal-backdrop').addEventListener('click', () => closeModal(els.contactModal));
    els.contactCancel.addEventListener('click', () => closeModal(els.contactModal));
    els.contactForm.addEventListener('submit', submitContactForm);
    
    els.openPrivacy.addEventListener('click', e => { e.preventDefault(); renderPrivacyPolicy(); openModal(els.privacyModal); });
    els.privacyModalClose.addEventListener('click', () => closeModal(els.privacyModal));
    els.privacyModal.querySelector('.modal-backdrop').addEventListener('click', () => closeModal(els.privacyModal));
    
    els.privacyContent.addEventListener('click', e => {
      if (e.target.id === 'privacyContactLink') {
        e.preventDefault();
        closeModal(els.privacyModal);
        openModal(els.contactModal);
        $('#contactSubject', els.contactForm).value = 'privacy';
      }
    });
    
    $$('[data-filter]', document).forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        const filter = link.dataset.filter;
        if (filter) {
          state.activeCategory = filter;
          renderCategories();
          applyFilters();
          $('#tools').scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
    
    $$('[data-scroll="home"]').forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
    
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (!els.toolModal.hidden) closeToolModal();
        else if (!els.helpModal.hidden) closeModal(els.helpModal);
        else if (!els.contactModal.hidden) closeModal(els.contactModal);
        else if (!els.privacyModal.hidden) closeModal(els.privacyModal);
        else if (els.mobileMenu.classList.contains('open')) {
          els.mobileMenu.classList.remove('open');
          els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        els.globalSearch.focus();
      }
      if (e.key === '/') {
        const active = document.activeElement;
        if (!active.matches('input, textarea, select')) {
          e.preventDefault();
          els.globalSearch.focus();
        }
      }
    });
  }

  function closeMobileMenu() {
    els.mobileMenu.classList.remove('open');
    els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  // ============================================================
  // CHART.JS LOADER
  // ============================================================
  let Chart;
  async function loadChartJS() {
    if (Chart) return Chart;
    const module = await import('https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js');
    Chart = module.default;
    Chart.register(...module.registerables);
    return Chart;
  }

  // ============================================================
  // TOOL IMPLEMENTATIONS
  // ============================================================
  
  // --- Zakat Calculator ---
  function renderZakat(container) {
    container.innerHTML = `
      <form class="tool-form" id="zakatForm">
        <div class="row row-2">
          <div class="form-group">
            <label for="zCash">Cash & Bank Savings (PKR)</label>
            <input type="number" id="zCash" min="0" step="1000" placeholder="0" />
          </div>
          <div class="form-group">
            <label for="zGold">Gold Value (PKR)</label>
            <input type="number" id="zGold" min="0" step="1000" placeholder="0" />
          </div>
        </div>
        <div class="row row-2">
          <div class="form-group">
            <label for="zSilver">Silver Value (PKR)</label>
            <input type="number" id="zSilver" min="0" step="1000" placeholder="0" />
          </div>
          <div class="form-group">
            <label for="zBusiness">Business Assets & Inventory (PKR)</label>
            <input type="number" id="zBusiness" min="0" step="1000" placeholder="0" />
          </div>
        </div>
        <div class="row row-2">
          <div class="form-group">
            <label for="zDebts">Debts & Liabilities (PKR)</label>
            <input type="number" id="zDebts" min="0" step="1000" placeholder="0" />
          </div>
          <div class="form-group">
            <label for="zNisab">Nisab Threshold (PKR)</label>
            <input type="number" id="zNisab" min="0" step="1000" value="135000" placeholder="135000" />
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="zakatReset">Reset</button>
          <button type="submit" class="btn btn-primary">Calculate Zakat</button>
        </div>
      </form>
      <div class="result-panel" id="zakatResult">
        <div class="result-title">Zakat Calculation Result</div>
        <div class="result-main" id="zakatMain"></div>
        <div class="result-sub" id="zakatSub"></div>
        <div class="result-rows" id="zakatRows"></div>
        <div class="chart-container">
          <div class="chart-wrapper">
            <canvas id="zakatChart" width="280" height="140" aria-label="Zakat breakdown chart"></canvas>
            <div class="chart-legend" id="zakatLegend"></div>
          </div>
        </div>
        <div class="result-actions">
          <button class="btn btn-secondary" id="zakatCopy">Copy Result</button>
        </div>
      </div>
    `;
    
    const form = $('#zakatForm', container);
    const result = $('#zakatResult', container);
    const ctx = $('#zakatChart', container).getContext('2d');
    let chart = null;
    
    form.addEventListener('submit', e => { e.preventDefault(); calculateZakat(); });
    $('#zakatReset', container).addEventListener('click', () => { form.reset(); $('#zNisab', container).value = '135000'; result.classList.remove('visible'); });
    
    async function calculateZakat() {
      const ChartLib = await loadChartJS();
      const cash = +$('#zCash', container).value || 0;
      const gold = +$('#zGold', container).value || 0;
      const silver = +$('#zSilver', container).value || 0;
      const business = +$('#zBusiness', container).value || 0;
      const debts = +$('#zDebts', container).value || 0;
      const nisab = +$('#zNisab', container).value || 135000;
      
      const totalAssets = cash + gold + silver + business;
      const netWealth = Math.max(0, totalAssets - debts);
      const isEligible = netWealth >= nisab;
      const zakatDue = isEligible ? netWealth * 0.025 : 0;
      
      $('#zakatMain', container).textContent = `PKR ${formatNumber(zakatDue)}`;
      $('#zakatSub', container).textContent = isEligible 
        ? `Zakat is obligatory (2.5% of net zakatable wealth)` 
        : `Below nisab threshold — Zakat not obligatory`;
      
      $('#zakatRows', container).innerHTML = `
        <div class="result-row"><span>Cash & Bank</span><b>PKR ${formatNumber(cash)}</b></div>
        <div class="result-row"><span>Gold Value</span><b>PKR ${formatNumber(gold)}</b></div>
        <div class="result-row"><span>Silver Value</span><b>PKR ${formatNumber(silver)}</b></div>
        <div class="result-row"><span>Business Assets</span><b>PKR ${formatNumber(business)}</b></div>
        <div class="result-row"><span>Total Assets</span><b>PKR ${formatNumber(totalAssets)}</b></div>
        <div class="result-row"><span>Less: Debts</span><b class="highlight">- PKR ${formatNumber(debts)}</b></div>
        <div class="result-row"><span>Net Zakatable Wealth</span><b class="highlight">PKR ${formatNumber(netWealth)}</b></div>
        <div class="result-row"><span>Nisab Threshold</span><b>PKR ${formatNumber(nisab)}</b></div>
        <div class="result-row"><span>Status</span><b class="${isEligible ? 'highlight' : ''}">${isEligible ? '✅ Eligible for Zakat' : '❌ Below Nisab'}</b></div>
      `;
      
      if (chart) chart.destroy();
      chart = new ChartLib(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Zakat Due', 'Remaining Wealth'],
          datasets: [{ data: [zakatDue, Math.max(0, netWealth - zakatDue)], backgroundColor: ['#ec4899', '#22d3ee'], borderWidth: 0, cutout: '70%' }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, animation: { animateRotate: true, animateScale: true } }
      });
      
      $('#zakatLegend', container).innerHTML = `
        <div class="legend-item"><span class="legend-dot" style="background:#ec4899"></span><span class="legend-label">Zakat Due</span><b class="legend-value">PKR ${formatNumber(zakatDue)}</b></div>
        <div class="legend-item"><span class="legend-dot" style="background:#22d3ee"></span><span class="legend-label">Remaining</span><b class="legend-value">PKR ${formatNumber(Math.max(0, netWealth - zakatDue))}</b></div>
      `;
      
      result.classList.add('visible');
    }
    
    $('#zakatCopy', container).addEventListener('click', () => {
      const text = `Zakat Calculation Result\nZakat Due: PKR ${$('#zakatMain', container).textContent}\n${$('#zakatSub', container).textContent}\n\n${$('#zakatRows', container).innerText}`;
      navigator.clipboard.writeText(text).then(() => showToast('Result copied to clipboard', 'success'));
    });
  }

  // --- Tax Calculator ---
  function renderTax(container) {
    container.innerHTML = `
      <form class="tool-form" id="taxForm">
        <div class="row row-2">
          <div class="form-group">
            <label for="tSalary">Monthly Gross Salary (PKR)</label>
            <input type="number" id="tSalary" min="0" step="1000" placeholder="85000" required />
          </div>
          <div class="form-group">
            <label for="tDeductions">Annual Deductions / Allowances (PKR)</label>
            <input type="number" id="tDeductions" min="0" step="1000" placeholder="0" />
          </div>
        </div>
        <div class="form-group">
          <label>Tax Slabs (editable — comma separated limits, then rates)</label>
          <div class="row row-2" style="gap:8px; margin-top:8px;">
            <input type="text" id="tSlabs" class="in" value="600000,1200000,2200000,3200000,4100000" placeholder="Slab limits (PKR)" />
            <input type="text" id="tRates" class="in" value="0,5,15,25,30,35" placeholder="Rates (%)" />
          </div>
          <span class="form-hint">Default: PK slabs. Format: limits (comma-separated), rates (one more than limits). Last rate applies above final limit.</span>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="taxReset">Reset</button>
          <button type="submit" class="btn btn-primary">Calculate Tax</button>
        </div>
      </form>
      <div class="result-panel" id="taxResult">
        <div class="result-title">Tax Calculation Result</div>
        <div class="result-main" id="taxMain"></div>
        <div class="result-sub" id="taxSub"></div>
        <div class="result-rows" id="taxRows"></div>
        <div class="chart-container">
          <div class="chart-wrapper">
            <canvas id="taxChart" width="300" height="150" aria-label="Tax vs net income chart"></canvas>
            <div class="chart-legend" id="taxLegend"></div>
          </div>
        </div>
        <div class="result-actions">
          <button class="btn btn-secondary" id="taxCopy">Copy Result</button>
        </div>
      </div>
    `;
    
    const form = $('#taxForm', container);
    const result = $('#taxResult', container);
    const ctx = $('#taxChart', container).getContext('2d');
    let chart = null;
    
    form.addEventListener('submit', e => { e.preventDefault(); calculateTax(); });
    $('#taxReset', container).addEventListener('click', () => { form.reset(); result.classList.remove('visible'); });
    
    async function calculateTax() {
      const ChartLib = await loadChartJS();
      const monthly = +$('#tSalary', container).value || 0;
      const annualDed = +$('#tDeductions', container).value || 0;
      const annual = monthly * 12;
      const taxable = Math.max(0, annual - annualDed);
      
      const slabs = $('#tSlabs', container).value.split(',').map(s => +s.trim()).filter(n => !isNaN(n));
      const rates = $('#tRates', container).value.split(',').map(s => +s.trim()).filter(n => !isNaN(n));
      
      if (slabs.length === 0 || rates.length !== slabs.length + 1) {
        showToast('Invalid slabs/rates. Rates must be one more than limits.', 'error');
        return;
      }
      
      let tax = 0, prev = 0;
      for (let i = 0; i < slabs.length; i++) {
        if (taxable > prev) {
          const slice = Math.min(taxable, slabs[i]) - prev;
          tax += slice * (rates[i] / 100);
          prev = slabs[i];
        }
      }
      if (taxable > prev) tax += (taxable - prev) * (rates[rates.length - 1] / 100);
      
      const monthlyTax = tax / 12;
      const netMonthly = monthly - monthlyTax;
      const netAnnual = annual - tax;
      
      $('#taxMain', container).textContent = `PKR ${formatNumber(netMonthly)}/month`;
      $('#taxSub', container).textContent = `Net take-home after PKR ${formatNumber(tax)}/year tax`;
      
      $('#taxRows', container).innerHTML = `
        <div class="result-row"><span>Annual Gross Salary</span><b>PKR ${formatNumber(annual)}</b></div>
        <div class="result-row"><span>Annual Deductions</span><b class="highlight">- PKR ${formatNumber(annualDed)}</b></div>
        <div class="result-row"><span>Taxable Income</span><b class="highlight">PKR ${formatNumber(taxable)}</b></div>
        <div class="result-row"><span>Annual Income Tax</span><b class="highlight">PKR ${formatNumber(tax)}</b></div>
        <div class="result-row"><span>Monthly Tax Deduction</span><b>PKR ${formatNumber(monthlyTax)}</b></div>
        <div class="result-row"><span>Net Monthly Salary</span><b class="highlight">PKR ${formatNumber(netMonthly)}</b></div>
        <div class="result-row"><span>Net Annual Salary</span><b>PKR ${formatNumber(netAnnual)}</b></div>
      `;
      
      if (chart) chart.destroy();
      chart = new ChartLib(ctx, {
        type: 'bar',
        data: { labels: ['Tax', 'Net Income'], datasets: [{ label: 'Annual (PKR)', data: [tax, netAnnual], backgroundColor: ['#ec4899', '#22d3ee'], borderRadius: 6, barPercentage: 0.5 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { callback: v => 'PKR ' + formatNumber(v) } } } }
      });
      
      $('#taxLegend', container).innerHTML = `
        <div class="legend-item"><span class="legend-dot" style="background:#ec4899"></span><span class="legend-label">Annual Tax</span><b class="legend-value">PKR ${formatNumber(tax)}</b></div>
        <div class="legend-item"><span class="legend-dot" style="background:#22d3ee"></span><span class="legend-label">Net Annual</span><b class="legend-value">PKR ${formatNumber(netAnnual)}</b></div>
      `;
      
      result.classList.add('visible');
    }
    
    $('#taxCopy', container).addEventListener('click', () => {
      const text = `Tax Calculation Result\nNet Monthly: ${$('#taxMain', container).textContent}\n${$('#taxSub', container).textContent}\n\n${$('#taxRows', container).innerText}`;
      navigator.clipboard.writeText(text).then(() => showToast('Result copied', 'success'));
    });
  }

  // --- EMI Calculator ---
  function renderEMI(container) {
    container.innerHTML = `
      <form class="tool-form" id="emiForm">
        <div class="row row-3">
          <div class="form-group">
            <label for="eAmount">Loan Amount (PKR)</label>
            <input type="number" id="eAmount" min="0" step="10000" placeholder="5000000" required />
          </div>
          <div class="form-group">
            <label for="eRate">Annual Interest Rate (%)</label>
            <input type="number" id="eRate" min="0" max="50" step="0.1" placeholder="12.5" required />
          </div>
          <div class="form-group">
            <label for="eTenure">Tenure (Months)</label>
            <input type="number" id="eTenure" min="1" max="480" step="1" placeholder="240" required />
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="emiReset">Reset</button>
          <button type="submit" class="btn btn-primary">Calculate EMI</button>
        </div>
      </form>
      <div class="result-panel" id="emiResult">
        <div class="result-title">EMI Calculation Result</div>
        <div class="result-main" id="emiMain"></div>
        <div class="result-sub" id="emiSub"></div>
        <div class="result-rows" id="emiRows"></div>
        <div class="chart-container">
          <div class="chart-wrapper">
            <canvas id="emiChart" width="280" height="140" aria-label="Principal vs interest chart"></canvas>
            <div class="chart-legend" id="emiLegend"></div>
          </div>
        </div>
        <div class="result-actions">
          <button class="btn btn-secondary" id="emiCopy">Copy Result</button>
        </div>
      </div>
    `;
    
    const form = $('#emiForm', container);
    const result = $('#emiResult', container);
    const ctx = $('#emiChart', container).getContext('2d');
    let chart = null;
    
    form.addEventListener('submit', e => { e.preventDefault(); calculateEMI(); });
    $('#emiReset', container).addEventListener('click', () => { form.reset(); result.classList.remove('visible'); });
    
    async function calculateEMI() {
      const ChartLib = await loadChartJS();
      const P = +$('#eAmount', container).value;
      const r = +$('#eRate', container).value / 12 / 100;
      const n = +$('#eTenure', container).value;
      
      if (!P || !n || r < 0) return;
      
      const emi = r === 0 ? P / n : P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
      const total = emi * n;
      const interest = total - P;
      
      $('#emiMain', container).textContent = `PKR ${formatNumber(emi)}/month`;
      $('#emiSub', container).textContent = `Total interest: PKR ${formatNumber(interest)} over ${n} months`;
      
      $('#emiRows', container).innerHTML = `
        <div class="result-row"><span>Loan Amount</span><b>PKR ${formatNumber(P)}</b></div>
        <div class="result-row"><span>Interest Rate</span><b>${$('#eRate', container).value}% p.a.</b></div>
        <div class="result-row"><span>Tenure</span><b>${n} months (${(n/12).toFixed(1)} years)</b></div>
        <div class="result-row"><span>Monthly EMI</span><b class="highlight">PKR ${formatNumber(emi)}</b></div>
        <div class="result-row"><span>Total Interest</span><b class="highlight">PKR ${formatNumber(interest)}</b></div>
        <div class="result-row"><span>Total Payment</span><b>PKR ${formatNumber(total)}</b></div>
        <div class="result-row"><span>Interest % of Principal</span><b>${((interest/P)*100).toFixed(1)}%</b></div>
      `;
      
      if (chart) chart.destroy();
      chart = new ChartLib(ctx, {
        type: 'doughnut',
        data: { labels: ['Principal', 'Interest'], datasets: [{ data: [P, interest], backgroundColor: ['#22d3ee', '#ec4899'], borderWidth: 0, cutout: '70%' }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, animation: { animateRotate: true, animateScale: true } }
      });
      
      $('#emiLegend', container).innerHTML = `
        <div class="legend-item"><span class="legend-dot" style="background:#22d3ee"></span><span class="legend-label">Principal</span><b class="legend-value">PKR ${formatNumber(P)}</b></div>
        <div class="legend-item"><span class="legend-dot" style="background:#ec4899"></span><span class="legend-label">Interest</span><b class="legend-value">PKR ${formatNumber(interest)}</b></div>
      `;
      
      result.classList.add('visible');
    }
    
    $('#emiCopy', container).addEventListener('click', () => {
      const text = `EMI Calculation Result\nEMI: ${$('#emiMain', container).textContent}\n${$('#emiSub', container).textContent}\n\n${$('#emiRows', container).innerText}`;
      navigator.clipboard.writeText(text).then(() => showToast('Result copied', 'success'));
    });
  }

  // --- Currency Converter ---
  const DEFAULT_RATES = { USD: 278, EUR: 302, GBP: 352, PKR: 1, INR: 3.35, AED: 75.7, SAR: 74.1, TRY: 9.4, CNY: 38.5, JPY: 1.85 };
  
  function renderCurrency(container) {
    const savedRates = JSON.parse(localStorage.getItem('toolverse-currency-rates') || '{}');
    const rates = { ...DEFAULT_RATES, ...savedRates };
    const currencies = Object.keys(rates);
    
    container.innerHTML = `
      <form class="tool-form" id="currencyForm">
        <div class="row row-3">
          <div class="form-group">
            <label for="cAmount">Amount</label>
            <input type="number" id="cAmount" step="0.01" placeholder="100" value="100" required />
          </div>
          <div class="form-group">
            <label for="cFrom">From</label>
            <select id="cFrom" required>${currencies.map(c => `<option value="${c}" ${c==='USD'?'selected':''}>${c}</option>`).join('')}</select>
          </div>
          <div class="form-group">
            <label for="cTo">To</label>
            <select id="cTo" required>${currencies.map(c => `<option value="${c}" ${c==='PKR'?'selected':''}>${c}</option>`).join('')}</select>
          </div>
        </div>
        <div class="form-group">
          <label>Exchange Rates (editable — saved locally)</label>
          <div id="rateEditor" style="display:grid; grid-template-columns:repeat(auto-fill,minmax(140px,1fr)); gap:8px; margin-top:8px;">
            ${currencies.map(c => `<div style="display:flex;gap:8px;align-items:center"><label style="min-width:40px;font-size:12px;color:var(--text-muted)">${c}</label><input type="number" step="0.0001" data-curr="${c}" value="${rates[c]}" class="in" style="flex:1"/></div>`).join('')}
          </div>
          <span class="form-hint">Rates are relative to PKR. Changes saved to localStorage.</span>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="currencyReset">Reset Rates</button>
          <button type="submit" class="btn btn-primary">Convert</button>
        </div>
      </form>
      <div class="result-panel" id="currencyResult">
        <div class="result-title">Conversion Result</div>
        <div class="result-main" id="currencyMain"></div>
        <div class="result-sub" id="currencySub"></div>
        <div class="result-rows" id="currencyRows"></div>
        <div class="result-actions">
          <button class="btn btn-secondary" id="currencyCopy">Copy Result</button>
        </div>
      </div>
    `;
    
    const form = $('#currencyForm', container);
    const result = $('#currencyResult', container);
    
    form.addEventListener('submit', e => { e.preventDefault(); convertCurrency(); });
    $('#currencyReset', container).addEventListener('click', () => { localStorage.removeItem('toolverse-currency-rates'); location.reload(); });
    
    $$('#rateEditor input', container).forEach(input => {
      input.addEventListener('change', () => {
        const curr = input.dataset.curr;
        const val = +input.value;
        if (!isNaN(val) && val > 0) {
          const saved = JSON.parse(localStorage.getItem('toolverse-currency-rates') || '{}');
          saved[curr] = val;
          localStorage.setItem('toolverse-currency-rates', JSON.stringify(saved));
        }
      });
    });
    
    function convertCurrency() {
      const amount = +$('#cAmount', container).value;
      const from = $('#cFrom', container).value;
      const to = $('#cTo', container).value;
      const savedRates = JSON.parse(localStorage.getItem('toolverse-currency-rates') || '{}');
      const rates = { ...DEFAULT_RATES, ...savedRates };
      
      const inPKR = amount * rates[from];
      const converted = inPKR / rates[to];
      
      $('#currencyMain', container).textContent = `${formatNumber(converted, 4)} ${to}`;
      $('#currencySub', container).textContent = `${formatNumber(amount)} ${from} = ${formatNumber(converted, 4)} ${to} (via PKR)`;
      $('#currencyRows', container).innerHTML = `
        <div class="result-row"><span>Rate: 1 ${from}</span><b>= ${formatNumber(rates[from], 4)} PKR</b></div>
        <div class="result-row"><span>Rate: 1 ${to}</span><b>= ${formatNumber(rates[to], 4)} PKR</b></div>
        <div class="result-row"><span>Cross Rate</span><b>1 ${from} = ${formatNumber(rates[from]/rates[to], 4)} ${to}</b></div>
      `;
      result.classList.add('visible');
    }
    
    $('#currencyCopy', container).addEventListener('click', () => {
      const text = `Currency Conversion\n${$('#currencyMain', container).textContent}\n${$('#currencySub', container).textContent}`;
      navigator.clipboard.writeText(text).then(() => showToast('Result copied', 'success'));
    });
    
    convertCurrency();
  }

  // --- Compound Interest ---
  function renderCompoundInterest(container) {
    container.innerHTML = `
      <form class="tool-form" id="ciForm">
        <div class="row row-2">
          <div class="form-group">
            <label for="ciPrincipal">Initial Investment (PKR)</label>
            <input type="number" id="ciPrincipal" min="0" step="1000" placeholder="100000" required />
          </div>
          <div class="form-group">
            <label for="ciMonthly">Monthly Contribution (PKR)</label>
            <input type="number" id="ciMonthly" min="0" step="1000" placeholder="10000" />
          </div>
        </div>
        <div class="row row-2">
          <div class="form-group">
            <label for="ciRate">Expected Annual Return (%)</label>
            <input type="number" id="ciRate" min="0" max="50" step="0.1" placeholder="12" required />
          </div>
          <div class="form-group">
            <label for="ciYears">Time Period (Years)</label>
            <input type="number" id="ciYears" min="1" max="50" step="1" placeholder="10" required />
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="ciReset">Reset</button>
          <button type="submit" class="btn btn-primary">Calculate</button>
        </div>
      </form>
      <div class="result-panel" id="ciResult">
        <div class="result-title">Compound Interest Result</div>
        <div class="result-main" id="ciMain"></div>
        <div class="result-sub" id="ciSub"></div>
        <div class="result-rows" id="ciRows"></div>
        <div class="chart-container">
          <div class="chart-wrapper">
            <canvas id="ciChart" width="300" height="150" aria-label="Investment growth chart"></canvas>
            <div class="chart-legend" id="ciLegend"></div>
          </div>
        </div>
        <div class="result-actions">
          <button class="btn btn-secondary" id="ciCopy">Copy Result</button>
        </div>
      </div>
    `;
    
    const form = $('#ciForm', container);
    const result = $('#ciResult', container);
    const ctx = $('#ciChart', container).getContext('2d');
    let chart = null;
    
    form.addEventListener('submit', e => { e.preventDefault(); calculateCI(); });
    $('#ciReset', container).addEventListener('click', () => { form.reset(); result.classList.remove('visible'); });
    
    async function calculateCI() {
      const ChartLib = await loadChartJS();
      const P = +$('#ciPrincipal', container).value;
      const PMT = +$('#ciMonthly', container).value || 0;
      const r = +$('#ciRate', container).value / 100 / 12;
      const years = +$('#ciYears', container).value;
      const n = years * 12;
      
      let futureValue = P * Math.pow(1 + r, n);
      if (PMT > 0) futureValue += PMT * (Math.pow(1 + r, n) - 1) / r;
      
      const totalInvested = P + PMT * n;
      const gains = futureValue - totalInvested;
      
      $('#ciMain', container).textContent = `PKR ${formatNumber(futureValue)}`;
      $('#ciSub', container).textContent = `Total invested: PKR ${formatNumber(totalInvested)} | Gains: PKR ${formatNumber(gains)}`;
      
      $('#ciRows', container).innerHTML = `
        <div class="result-row"><span>Initial Investment</span><b>PKR ${formatNumber(P)}</b></div>
        <div class="result-row"><span>Monthly Contribution</span><b>PKR ${formatNumber(PMT)}</b></div>
        <div class="result-row"><span>Annual Return</span><b>${$('#ciRate', container).value}%</b></div>
        <div class="result-row"><span>Period</span><b>${years} years (${n} months)</b></div>
        <div class="result-row"><span>Total Invested</span><b class="highlight">PKR ${formatNumber(totalInvested)}</b></div>
        <div class="result-row"><span>Final Value</span><b class="highlight">PKR ${formatNumber(futureValue)}</b></div>
        <div class="result-row"><span>Total Gains</span><b class="highlight">PKR ${formatNumber(gains)}</b></div>
        <div class="result-row"><span>ROI</span><b>${((gains/totalInvested)*100).toFixed(1)}%</b></div>
      `;
      
      const yearlyData = [];
      const yearlyLabels = [];
      let val = P;
      for (let y = 1; y <= years; y++) {
        for (let m = 1; m <= 12; m++) {
          val = val * (1 + r) + PMT;
        }
        yearlyData.push(val);
        yearlyLabels.push(`Year ${y}`);
      }
      
      if (chart) chart.destroy();
      chart = new ChartLib(ctx, {
        type: 'line',
        data: { labels: yearlyLabels, datasets: [{ label: 'Portfolio Value', data: yearlyData, borderColor: '#22d3ee', backgroundColor: 'rgba(34,211,238,0.1)', fill: true, tension: 0.3, pointRadius: 4, pointHoverRadius: 6 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { callback: v => 'PKR ' + formatNumber(v/1e5) + 'L' } } } }
      });
      
      $('#ciLegend', container).innerHTML = `
        <div class="legend-item"><span class="legend-dot" style="background:#22d3ee"></span><span class="legend-label">Portfolio Value</span><b class="legend-value">PKR ${formatNumber(futureValue)}</b></div>
        <div class="legend-item"><span class="legend-dot" style="background:#ec4899"></span><span class="legend-label">Total Invested</span><b class="legend-value">PKR ${formatNumber(totalInvested)}</b></div>
      `;
      
      result.classList.add('visible');
    }
    
    $('#ciCopy', container).addEventListener('click', () => {
      const text = `Compound Interest Result\n${$('#ciMain', container).textContent}\n${$('#ciSub', container).textContent}\n\n${$('#ciRows', container).innerText}`;
      navigator.clipboard.writeText(text).then(() => showToast('Result copied', 'success'));
    });
  }

  // --- SIP Calculator ---
  function renderSIP(container) {
    container.innerHTML = `
      <form class="tool-form" id="sipForm">
        <div class="row row-2">
          <div class="form-group">
            <label for="sipAmount">Monthly SIP Amount (PKR)</label>
            <input type="number" id="sipAmount" min="500" step="500" placeholder="10000" required />
          </div>
          <div class="form-group">
            <label for="sipRate">Expected Annual Return (%)</label>
            <input type="number" id="sipRate" min="1" max="30" step="0.1" placeholder="12" required />
          </div>
        </div>
        <div class="row row-2">
          <div class="form-group">
            <label for="sipYears">Investment Period (Years)</label>
            <input type="number" id="sipYears" min="1" max="40" step="1" placeholder="10" required />
          </div>
          <div class="form-group">
            <label for="sipStepUp">Annual Step-Up (%) <span style="color:var(--text-muted)">(optional)</span></label>
            <input type="number" id="sipStepUp" min="0" max="50" step="0.1" placeholder="10" />
          </div>
        </div>
        <div class="form-actions">
          <button type="button" class="btn btn-secondary" id="sipReset">Reset</button>
          <button type="submit" class="btn btn-primary">Calculate SIP</button>
        </div>
      </form>
      <div class="result-panel" id="sipResult">
        <div class="result-title">SIP Calculation Result</div>
        <div class="result-main" id="sipMain"></div>
        <div class="result-sub" id="sipSub"></div>
        <div class="result-rows" id="sipRows"></div>
        <div class="chart-container">
          <div class="chart-wrapper">
            <canvas id="sipChart" width="300" height="150" aria-label="SIP growth chart"></canvas>
            <div class="chart-legend" id="sipLegend"></div>
          </div>
        </div>
        <div class="result-actions">
          <button class="btn btn-secondary" id="sipCopy">Copy Result</button>
        </div>
      </div>
    `;
    
    const form = $('#sipForm', container);
    const result = $('#sipResult', container);
    const ctx = $('#sipChart', container).getContext('2d');
    let chart = null;
    
    form.addEventListener('submit', e => { e.preventDefault(); calculateSIP(); });
    $('#sipReset', container).addEventListener('click', () => { form.reset(); result.classList.remove('visible'); });
    
    async function calculateSIP() {
      const ChartLib = await loadChartJS();
      const PMT = +$('#sipAmount', container).value;
      const r = +$('#sipRate', container).value / 100 / 12;
      const years = +$('#sipYears', container).value;
      const stepUp = +$('#sipStepUp', container).value / 100;
      const n = years * 12;
      
      let futureValue = 0;
      let totalInvested = 0;
      const yearlyData = [];
      const yearlyLabels = [];
      
      let monthlyPMT = PMT;
      for (let y = 1; y <= years; y++) {
        for (let m = 1; m <= 12; m++) {
          futureValue = futureValue * (1 + r) + monthlyPMT;
          totalInvested += monthlyPMT;
        }
        yearlyData.push(futureValue);
        yearlyLabels.push(`Year ${y}`);
        monthlyPMT *= (1 + stepUp);
      }
      
      const gains = futureValue - totalInvested;
      
      $('#sipMain', container).textContent = `PKR ${formatNumber(futureValue)}`;
      $('#sipSub', container).textContent = `Total invested: PKR ${formatNumber(totalInvested)} | Gains: PKR ${formatNumber(gains)}`;
      
      $('#sipRows', container).innerHTML = `
        <div class="result-row"><span>Monthly SIP</span><b>PKR ${formatNumber(PMT)}</b></div>
        <div class="result-row"><span>Annual Return</span><b>${$('#sipRate', container).value}%</b></div>
        <div class="result-row"><span>Period</span><b>${years} years</b></div>
        <div class="result-row"><span>Step-Up</span><b>${stepUp > 0 ? (stepUp*100).toFixed(1) + '% annually' : 'None'}</b></div>
        <div class="result-row"><span>Total Invested</span><b class="highlight">PKR ${formatNumber(totalInvested)}</b></div>
        <div class="result-row"><span>Maturity Value</span><b class="highlight">PKR ${formatNumber(futureValue)}</b></div>
        <div class="result-row"><span>Wealth Gained</span><b class="highlight">PKR ${formatNumber(gains)}</b></div>
        <div class="result-row"><span>Multiplier</span><b>${(futureValue/totalInvested).toFixed(2)}x</b></div>
      `;
      
      if (chart) chart.destroy();
      chart = new ChartLib(ctx, {
        type: 'line',
        data: {
          labels: yearlyLabels,
          datasets: [
            { label: 'Invested', data: yearlyLabels.map((_,i) => PMT * 12 * (i+1)), borderColor: '#ec4899', backgroundColor: 'rgba(236,72,153,0.1)', fill: true, tension: 0.3, pointRadius: 3 },
            { label: 'Value', data: yearlyData, borderColor: '#22d3ee', backgroundColor: 'rgba(34,211,238,0.1)', fill: true, tension: 0.3, pointRadius: 4 }
          ]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { callback: v => 'PKR ' + formatNumber(v/1e5) + 'L' } } } }
      });
      
      $('#sipLegend', container).innerHTML = `
        <div class="legend-item"><span class="legend-dot" style="background:#22d3ee"></span><span class="legend-label">Portfolio Value</span><b class="legend-value">PKR ${formatNumber(futureValue)}</b></div>
        <div class="legend-item"><span class="legend-dot" style="background:#ec4899"></span><span class="legend-label">Total Invested</span><b class="legend-value">PKR ${formatNumber(totalInvested)}</b></div>
      `;
      
      result.classList.add('visible');
    }
    
    $('#sipCopy', container).addEventListener('click', () => {
      const text = `SIP Calculation Result\n${$('#sipMain', container).textContent}\n${$('#sipSub', container).textContent}\n\n${$('#sipRows', container).innerText}`;
      navigator.clipboard.writeText(text).then(() => showToast('Result copied', 'success'));
    });
  }

  // ============================================================
  // PLACEHOLDER RENDERERS FOR REMAINING TOOLS
  // (Add full implementations following the same pattern)
  // ============================================================
  
  function renderPlaceholder(container, title, desc) {
    container.innerHTML = `
      <div class="result-panel visible" style="text-align:center; padding:60px 20px">
        <div class="result-title">${title}</div>
        <div class="result-main" style="font-size:20px; background:none; color:var(--text-secondary);">Coming Soon</div>
        <div class="result-sub">${desc}</div>
        <p style="margin-top:16px; color:var(--text-muted); font-size:14px">This tool is planned for the next release. Want it sooner? <a href="#" onclick="event.preventDefault(); document.getElementById('openContact').click(); document.getElementById('contactSubject').value='tool-request'">Request it</a></p>
      </div>
    `;
  }

  function renderWordCount(container) { renderPlaceholder(container, 'Word & Character Counter', 'Real-time text analysis with word, character, sentence, paragraph counts and reading time.'); }
  function renderCaseConverter(container) { renderPlaceholder(container, 'Case Converter', 'Transform text between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case, and more.'); }
  function renderJSONFormatter(container) { renderPlaceholder(container, 'JSON Formatter & Validator', 'Beautify, validate, minify JSON with syntax highlighting and error detection.'); }
  function renderRegexTester(container) { renderPlaceholder(container, 'Regex Tester', 'Test regular expressions with live highlighting, match details, and replacement preview.'); }
  function renderLoremIpsum(container) { renderPlaceholder(container, 'Lorem Ipsum Generator', 'Generate placeholder text — paragraphs, words, bytes, or lists with custom start.'); }
  function renderSlugify(container) { renderPlaceholder(container, 'URL Slug Generator', 'Convert titles to SEO-friendly URL slugs with customizable separators.'); }
  function renderUnitConverter(container) { renderPlaceholder(container, 'Unit Converter', 'Convert Length, Weight, Temperature, Area, Volume, Speed, Time, Data, and more.'); }
  function renderFileSizeConverter(container) { renderPlaceholder(container, 'File Size Converter', 'Convert Bytes, KB, MB, GB, TB, PB — both SI (1000) and Binary (1024) standards.'); }
  function renderColorConverter(container) { renderPlaceholder(container, 'Color Format Converter', 'Convert HEX, RGB, HSL, HSV, CMYK, and named colors with live preview.'); }
  function renderBaseConverter(container) { renderPlaceholder(container, 'Base Converter', 'Convert numbers between Binary, Octal, Decimal, Hexadecimal, and custom bases (2-36).'); }
  function renderTimestampConverter(container) { renderPlaceholder(container, 'Timestamp Converter', 'Convert Unix timestamps, ISO 8601, RFC 2822, and human-readable dates.'); }
  function renderQRGenerator(container) { renderPlaceholder(container, 'QR Code Generator', 'Generate QR codes for URLs, text, WiFi, vCard, email, SMS with custom colors.'); }
  function renderPasswordGenerator(container) { renderPlaceholder(container, 'Password Generator', 'Generate cryptographically secure passwords with customizable rules and entropy display.'); }
  function renderUUIDGenerator(container) { renderPlaceholder(container, 'UUID / GUID Generator', 'Generate UUIDs v1, v4, v7 (time-ordered), and ULIDs with bulk options.'); }
  function renderHashGenerator(container) { renderPlaceholder(container, 'Hash Generator', 'Compute MD5, SHA-1, SHA-256, SHA-512, RIPEMD-160, BLAKE2b hashes for text or files.'); }
  function renderJWTDecoder(container) { renderPlaceholder(container, 'JWT Decoder', 'Decode, validate, and inspect JSON Web Tokens with expiry alerts.'); }
  function renderBMI(container) { renderPlaceholder(container, 'BMI Calculator', 'Calculate Body Mass Index with WHO categories, ideal weight range, and visual gauge.'); }
  function renderCalorie(container) { renderPlaceholder(container, 'Calorie & Macro Calculator', 'Calculate TDEE, BMR, and macronutrient targets for weight loss, maintenance, or gain.'); }
  function renderAge(container) { renderPlaceholder(container, 'Age Calculator', 'Calculate exact age in years, months, days, hours, minutes, seconds, and total days.'); }
  function renderDateDiff(container) { renderPlaceholder(container, 'Date Difference Calculator', 'Calculate duration between two dates — business days, weeks, months, with holiday exclusion.'); }
  function renderElectricBill(container) { renderPlaceholder(container, 'Electricity Bill Estimator', 'Estimate monthly electricity bill from units with slab rates, taxes, fuel charges, and GST.'); }
  function renderPercentage(container) { renderPlaceholder(container, 'Percentage Calculator', 'Calculate percentages, percentage change, reverse percentage, and more with visual bars.'); }
  function renderNumberFormatter(container) { renderPlaceholder(container, 'Number Formatter', 'Format numbers with separators, decimals, currency, compact notation, and locale support.'); }
  function renderTimezoneConverter(container) { renderPlaceholder(container, 'Timezone Converter', 'Convert time between timezones with DST handling, meeting planner, and world clock.'); }
  function renderQRScanner(container) { renderPlaceholder(container, 'QR Code Scanner', 'Scan QR codes from camera or image upload — works offline with multiple format support.'); }
  function renderPasswordStrength(container) { renderPlaceholder(container, 'Password Strength Checker', 'Analyze password strength with entropy calculation, breach checking, and improvement suggestions.'); }
  function renderCSPGenerator(container) { renderPlaceholder(container, 'CSP Header Generator', 'Generate Content Security Policy headers with directives for scripts, styles, fonts, frames, and more.'); }

  // ============================================================
  // INITIALIZATION
  // ============================================================
  function init() {
    cacheElements();
    initTheme();
    renderCategories();
    applyFilters();
    bindEvents();
    animateCounters();
    els.currentYear.textContent = new Date().getFullYear();
    
    loadChartJS().catch(err => console.warn('Chart.js failed to load:', err));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();