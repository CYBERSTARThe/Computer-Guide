/*
 * Supplemental content for Computer Guide.
 * Loaded before script.js. The host merges topicEnrichment into existing topics
 * and then adds newTopics to the topic map.
 *
 * Content is intentionally static, plain text, and safe to pass through the
 * viewer's existing escapeHTML() renderer.
 */

const topicEnrichment = {
    cpu: {
        quickAnswer: "The CPU is the general-purpose processor that runs program instructions and coordinates work across the computer. CPU suitability depends on workload, not just its advertised clock speed.",
        howItWorks: "The CPU repeatedly fetches instructions, decodes them, executes operations, and writes results. Cores can work on separate tasks, while cache keeps frequently needed data close to the execution units. The operating system schedules threads onto available cores.",
        whyItMatters: "CPU performance affects application responsiveness, compilation, simulation, office work, and many games. A faster CPU cannot compensate for every bottleneck: insufficient RAM, slow storage, thermal limits, or a weak GPU may matter more for a particular task.",
        deepDive: "Compare CPUs by workload-relevant benchmarks, core and thread counts, sustained power behavior, platform compatibility, and total system cost. Turbo or boost speeds are short-term targets, and sustained performance depends on cooling and the manufacturer's power limits.",
        keyPoints: [
            "More cores help when software can run work in parallel.",
            "Single-thread performance still matters for many everyday applications.",
            "Cache, architecture, memory support, and power limits affect real performance.",
            "A CPU must be compatible with the motherboard socket and firmware.",
            "Use workload benchmarks rather than clock speed alone when comparing CPUs."
        ]
    },
    ram: {
        quickAnswer: "RAM is fast, temporary working space for active programs and data. More RAM mainly helps when the computer would otherwise need to move active data to slower storage.",
        howItWorks: "The operating system gives running programs memory regions in RAM. When physical RAM becomes scarce, it can page less-active data to a swap or page file; this preserves functionality but is much slower than keeping the data in RAM.",
        whyItMatters: "Enough RAM improves multitasking and reduces stalls in browsers, creative applications, virtual machines, and development tools. More RAM does not automatically make every program faster if the workload already fits comfortably.",
        deepDive: "Capacity, memory channels, speed, timings, and compatibility all matter. Matching modules in the recommended slots can enable dual-channel operation. Memory diagnostics are useful after upgrades, especially when crashes or corrupted files appear.",
        keyPoints: [
            "RAM is volatile: it normally loses its contents when power is removed.",
            "Insufficient RAM often causes paging, not permanent data loss.",
            "Check the system's maximum capacity and supported memory type before buying.",
            "Two compatible modules can improve bandwidth through multiple memory channels.",
            "Close applications or upgrade RAM only after checking what is actually limiting performance."
        ]
    },
    gpu: {
        quickAnswer: "A GPU performs many parallel calculations, especially for drawing images and video. Integrated GPUs share system memory, while discrete GPUs usually have their own VRAM and higher power use.",
        howItWorks: "The CPU submits graphics or compute work to the GPU. The GPU runs many small operations in parallel, stores working data in VRAM when available, and sends completed frames to a display or results back to an application.",
        whyItMatters: "GPU choice affects game frame rates, 3D work, video effects, scientific workloads, and some AI tools. Resolution, visual settings, software support, VRAM capacity, drivers, and cooling can all become limits.",
        deepDive: "A discrete GPU is not automatically better for every user. Integrated graphics may be sufficient for office work, video playback, and light games while consuming less power. Check required ports, power connectors, case clearance, and the application's supported APIs before upgrading.",
        keyPoints: [
            "Integrated graphics usually share system RAM; discrete cards commonly use VRAM.",
            "Frame rate and image quality are separate settings with different costs.",
            "VRAM capacity can limit high-resolution textures and large creative workloads.",
            "Drivers and application support are part of practical GPU performance.",
            "A GPU upgrade may also require a suitable PSU, case, and cooling system."
        ]
    },
    ssd: {
        quickAnswer: "An SSD uses flash memory and a controller to store data without spinning platters. It usually gives faster access and better shock resistance than an HDD, but it still needs backups and has finite write endurance.",
        howItWorks: "A controller maps logical addresses to flash cells, performs error management, and spreads writes across available cells. The drive may reserve spare area and use a cache; performance can fall during long writes or when the drive is nearly full.",
        whyItMatters: "An SSD can make booting, application launches, updates, and file searches feel much more responsive. Interface type matters: SATA SSDs and NVMe SSDs differ in maximum throughput, but everyday differences may be modest outside large transfers.",
        deepDive: "NAND type, controller design, sustained-write behavior, thermal throttling, warranty, and workload ratings are more informative than a single peak speed. Keep free space available, use the operating system's normal trim support, and never treat an SSD as an archive or backup by itself.",
        keyPoints: [
            "SSDs have no spinning platters, but their flash cells and controllers can still fail.",
            "NVMe is a storage protocol commonly used over PCIe; SATA is a different interface path.",
            "Peak sequential speed does not predict every application's responsiveness.",
            "Maintain backups before replacing or migrating a drive.",
            "Do not routinely defragment an SSD; use the operating system's storage maintenance tools."
        ]
    },
    hdd: {
        quickAnswer: "An HDD stores data magnetically on spinning platters. It is often cost-effective for large, infrequently accessed files, but it is slower and more sensitive to shock than an SSD.",
        howItWorks: "Platters rotate while an actuator positions read/write heads over tracks. The drive's seek time and rotational wait make small scattered reads much slower than sequential transfers.",
        whyItMatters: "HDDs remain useful for bulk media, local archives, surveillance recordings, and backup targets where capacity per dollar matters more than instant access. They should not be the only copy of important data.",
        deepDive: "Drive health tools can report indicators such as reallocated sectors or pending sectors, but no health report guarantees that a drive will continue working. Use appropriate redundancy and replace drives showing errors, unusual noise, repeated disconnects, or rapidly worsening health.",
        keyPoints: [
            "HDD performance is especially affected by random access and fragmentation.",
            "Keep portable HDDs still while they are operating and protect them from impact.",
            "Use a file system and enclosure compatible with the intended operating system.",
            "A large drive is not a backup unless a separate usable copy exists.",
            "Monitor important drives and test restores from backups periodically."
        ]
    },
    backup: {
        quickAnswer: "A backup is a separate, recoverable copy of data made so files can be restored after deletion, hardware failure, theft, malware, or another incident.",
        howItWorks: "Backup software selects data, copies it to another storage system, and may keep versions or deduplicate repeated blocks. A sound plan considers where copies are stored, how often they run, how long versions are retained, and how a restore is performed.",
        whyItMatters: "Synchronization is not the same as backup: a mistaken deletion or damaged file can synchronize to every copy. Backups reduce the impact of an incident only when they are independent enough and have been shown to restore correctly.",
        example: "Keep working files on the computer, make automatic versioned backups to a local drive, and maintain an additional copy in a separate location or reputable cloud service. Periodically restore a sample file and document the recovery steps.",
        deepDive: "Choose full, incremental, or differential approaches according to recovery goals. Protect backup accounts and drives, restrict unnecessary write access, retain older versions, and consider encryption for sensitive data. Balance recovery speed, cost, privacy, and the risk of a single incident reaching every copy.",
        keyPoints: [
            "A backup must be separate from the original and recoverable.",
            "Version history helps recover from accidental edits and delayed discovery.",
            "At least one copy should be isolated from ordinary device access or kept elsewhere.",
            "Test restores; a completed copy is not proof that recovery will work.",
            "Back up application data and recovery information, not only visible documents."
        ],
        related: ["backup-3-2-1", "cloud-storage", "ssd", "hdd"]
    },
    authentication: {
        quickAnswer: "Authentication is the process of verifying which user, device, or service is requesting access. Strong authentication combines something you know, have, or are, while reducing dependence on reusable passwords.",
        howItWorks: "A service checks a credential or authentication response and then creates a session or token with an appropriate lifetime. The service should protect recovery paths, notify users of suspicious sign-ins, and require a fresh check for sensitive actions.",
        whyItMatters: "Authentication is the gate before authorization decisions. A strong password alone can be exposed by reuse or phishing, so a second factor, passkey, or hardware-backed method can substantially reduce account takeover risk.",
        deepDive: "Multi-factor authentication is strongest when factors are independent and resistant to real-time phishing. Recovery codes should be stored safely, authenticator devices should be registered deliberately, and account owners should review active sessions and backup contact methods.",
        keyPoints: [
            "Authentication answers who or what is requesting access.",
            "Authorization answers what an authenticated identity may do.",
            "A second factor should be protected like a key to the account.",
            "Recovery and device enrollment deserve the same care as normal login.",
            "Prefer passkeys or hardware-backed factors when a service supports them."
        ],
        related: ["passkeys", "multi-factor-authentication", "authorization", "password-security"]
    },
    "password-security": {
        quickAnswer: "Password security is the practice of making account passwords difficult to guess or reuse while storing and recovering them safely. A password manager makes unique passwords practical for most accounts.",
        howItWorks: "Use a long, unique password or passphrase for each important account. A password manager generates and fills unique values; the service should store a verifier using a slow, salted password-hashing design rather than storing the password itself.",
        whyItMatters: "Password reuse turns one exposed account into a path to many others. Unique credentials, MFA, breach notifications, and careful recovery settings limit the damage when a service or device is compromised.",
        deepDive: "Length and uniqueness generally matter more than complicated substitutions. Avoid predictable personal details and repeated patterns. Protect the password-manager account with a strong primary credential and MFA, and keep recovery material accessible but private.",
        keyPoints: [
            "Never reuse an important password across services.",
            "A password manager can generate and remember unique credentials.",
            "Long passphrases are often easier to remember and harder to guess than short complex strings.",
            "MFA reduces risk but does not make phishing or unsafe recovery links harmless.",
            "Change a password when exposure is suspected, not merely on an arbitrary schedule."
        ],
        related: ["authentication", "passkeys", "multi-factor-authentication", "phishing"]
    },
    "network-security": {
        quickAnswer: "Network security protects devices, traffic, and services from unauthorized access, unsafe configuration, and disruption. It is a layered practice rather than a single firewall setting.",
        howItWorks: "A secure network uses updates, strong account controls, encrypted connections, sensible segmentation, secure Wi-Fi settings, and monitoring. Firewalls restrict unwanted paths, while applications and operating systems still need their own security controls.",
        whyItMatters: "Home and small-office networks connect valuable devices such as computers, phones, cameras, and printers. A compromised router or weak device password can expose many systems at once.",
        deepDive: "Change default administrator credentials, update router firmware, use modern Wi-Fi security, disable remote administration unless it is needed, and place untrusted IoT devices on a guest or separate network when practical. Do not assume Wi-Fi encryption protects data after it leaves the local network; use HTTPS and other service-level protections.",
        keyPoints: [
            "Keep routers, access points, operating systems, and applications updated.",
            "Use unique administrator and Wi-Fi credentials.",
            "Disable services and remote access that are not needed.",
            "Network separation can limit what a compromised device can reach.",
            "A firewall complements, but does not replace, secure accounts and patched devices."
        ],
        related: ["home-network-security", "wifi", "router", "firewall", "computer-security-update"]
    },
    wifi: {
        quickAnswer: "Wi-Fi is a family of wireless networking technologies that connects devices to an access point using radio. Actual speed and reliability depend on distance, interference, channel use, device capabilities, and the internet connection.",
        howItWorks: "An access point advertises a network name and coordinates radio communication with clients. Devices share the available channel, authenticate to the network, and send frames that are acknowledged and retransmitted when necessary.",
        whyItMatters: "Good Wi-Fi design improves coverage, latency, and reliability without confusing the local wireless link with the speed of the internet service. Moving an access point can help more than buying a faster plan.",
        deepDive: "Use a current security mode supported by all clients, place access points away from obstructions and interference, and prefer wired backhaul where possible for multi-access-point systems. Test at the location where the problem occurs; a speed test beside the router says little about a distant room.",
        keyPoints: [
            "Wi-Fi speed is shared among clients and varies with signal quality.",
            "A wireless connection to the router is separate from the router's internet speed.",
            "5 GHz and 6 GHz often offer more capacity but may have shorter range than 2.4 GHz.",
            "Use modern encryption and a strong unique network password.",
            "Placement, channel planning, and wired backhaul can improve reliability."
        ],
        related: ["home-network-security", "router", "network-latency", "network-bandwidth", "ethernet"]
    },
    "computer-performance": {
        quickAnswer: "Computer performance is how quickly and smoothly a system completes a particular workload. The limiting component may be the CPU, GPU, RAM, storage, network, software, thermals, or an external service.",
        howItWorks: "A workload creates demand for compute time, memory capacity, storage operations, graphics work, and network transfers. Monitoring those resources while reproducing the problem helps distinguish a real bottleneck from a vague feeling that the computer is slow.",
        whyItMatters: "Bottleneck-first troubleshooting avoids expensive upgrades that cannot improve the task. A system that is excellent for office work may be unsuitable for 3D rendering, and a fast local computer cannot fix a slow remote server.",
        deepDive: "Measure before and after a change, compare the same workload, and watch sustained temperatures and clock behavior. Check background processes, available storage, updates, drivers, and application settings. Be cautious with benchmark numbers that do not resemble the work you actually do.",
        keyPoints: [
            "Performance is workload-specific rather than a single universal score.",
            "Monitor CPU, GPU, memory, disk, network, temperature, and power behavior.",
            "High utilization is not automatically a fault; it may simply identify the bottleneck.",
            "Thermal throttling can reduce sustained speed after a short burst.",
            "Change one variable at a time when testing an upgrade or fix."
        ],
        related: ["cpu", "gpu", "ram", "ssd", "troubleshooting"]
    }
};

const newTopics = {
    passkeys: {
        title: "Passkeys",
        category: "Cybersecurity",
        icon: "🔑",
        keywords: ["passkeys", "passwordless login", "webauthn", "fido", "public key credential"],
        quickAnswer: "A passkey is a sign-in credential created for a service and unlocked on an approved device using a screen lock, biometric check, or another local method. It is designed to avoid sending a reusable password to the service.",
        howItWorks: "During enrollment, the device creates a credential pair and keeps the private part protected locally or through an approved synced credential system. The service stores the public part. During sign-in, the device verifies the user locally and signs a service-specific challenge; the service checks that signature.",
        whyItMatters: "Passkeys can reduce password reuse and make many look-alike login pages less useful because a credential is bound to the legitimate service. They also avoid asking users to remember a different secret for every site.",
        example: "When a website offers Add a passkey, enroll on a phone or computer you control, confirm the device's screen lock, and then use the device prompt the next time you sign in. Keep another approved sign-in or recovery method according to the service's instructions.",
        deepDive: "Passkeys can be device-bound or synchronized through a credential manager, depending on the platform. Review which devices and synced accounts have access, remove old devices, and understand the service's recovery process before relying on passkeys as the only route into an important account.",
        keyPoints: ["The private credential is protected by the device or credential manager.", "The service receives a public credential rather than a reusable password.", "A passkey is intended for the specific service where it was enrolled.", "Secure device locks and account recovery remain important.", "Use passkeys alongside sensible account and session management."],
        related: ["authentication", "multi-factor-authentication", "password-security", "phishing"]
    },
    "multi-factor-authentication": {
        title: "Multi-Factor Authentication",
        category: "Cybersecurity",
        icon: "🛡️",
        keywords: ["mfa", "2fa", "two factor authentication", "multi factor", "one time code", "security key"],
        quickAnswer: "Multi-factor authentication, or MFA, asks for two or more different kinds of evidence before granting access. Common factors include a password, an authenticator app, a hardware security key, or a biometric unlock of an approved device.",
        howItWorks: "A service verifies a primary credential and then requests another factor. The factor may generate a time-limited code, approve a prompt, or sign a challenge. The service should limit repeated attempts and provide secure recovery codes or procedures.",
        whyItMatters: "MFA can block many account takeovers even when a password is exposed. It is not equally strong in every form: carefully targeted approval scams and some real-time phishing attacks can still trick users, so use phishing-resistant options when available.",
        example: "Enable MFA in an account's security settings, register an authenticator app or security key, save recovery codes offline, and reject any approval prompt you did not initiate. Review the list of enrolled devices periodically.",
        deepDive: "Different factors have different tradeoffs in availability, recovery, privacy, and resistance to social engineering. Hardware keys and passkeys are strong options for supported services; authenticator codes are broadly compatible; text messages may be better than no second factor but should not be treated as the strongest option.",
        keyPoints: ["Factors should represent different kinds of evidence.", "Save recovery codes in a private, accessible place.", "Never approve an unexpected login prompt.", "Phishing-resistant factors are preferable for high-value accounts.", "MFA protects login but not an already-compromised active session."],
        related: ["authentication", "passkeys", "password-security", "phishing"]
    },
    "backup-3-2-1": {
        title: "3-2-1 Backup Strategy",
        category: "Technology",
        icon: "🗃️",
        keywords: ["3-2-1 backup", "backup strategy", "backup copies", "offsite backup", "restore test"],
        quickAnswer: "The 3-2-1 strategy is a practical backup guideline: keep at least three copies of important data, on at least two different kinds of storage or systems, with at least one copy stored separately from the main location.",
        howItWorks: "The working copy counts as one copy, and additional copies are made using independent media or services. A local copy can support fast recovery, while an off-site or otherwise isolated copy helps when theft, fire, ransomware, or a shared mistake affects the primary location.",
        whyItMatters: "One drive can fail, a sync folder can replicate deletion, and several devices can be damaged in one event. Diversity of location and access reduces the chance that one incident destroys every usable copy.",
        example: "Keep project files on a computer, use versioned backups to a local external drive, and maintain an encrypted cloud or off-site copy. Once a month, restore several files to a temporary folder and confirm that the recovery steps are understood.",
        deepDive: "Treat 3-2-1 as a baseline, not a rigid guarantee. Sensitive or critical data may need more copies, longer retention, immutable storage, or a documented recovery-time objective. Protect backup credentials and make sure the backup service can export data in a usable form.",
        keyPoints: ["Three copies means the original plus at least two backups.", "Different storage or systems reduce correlated failure risk.", "An off-site or isolated copy protects against local incidents.", "Versioning helps recover from silent corruption and accidental edits.", "A restore test is part of a backup plan, not an optional extra."],
        related: ["backup", "cloud-storage", "ssd", "hdd"]
    },
    "ssd-vs-hdd": {
        title: "SSD vs HDD",
        category: "Computers",
        icon: "⚖️",
        keywords: ["ssd vs hdd", "solid state versus hard drive", "storage comparison", "drive choice"],
        quickAnswer: "SSDs are usually faster, quieter, and more resistant to shock; HDDs often provide more capacity for the money. Choose based on access speed, capacity, portability, workload, and backup needs rather than a single headline specification.",
        howItWorks: "An SSD reads flash memory through an electronic controller, while an HDD moves heads over spinning magnetic platters. SSDs have much lower access latency; HDDs can deliver good sequential throughput but are slower for many small scattered operations.",
        whyItMatters: "Putting the operating system and active applications on an SSD usually improves responsiveness. A large HDD can be a sensible secondary target for media or local backups, provided there is another copy and the drive is monitored.",
        example: "A laptop may use a 1 TB SSD for portability and quick application launches, while a desktop stores a large media library on an HDD and backs both locations up to a separate device or service.",
        deepDive: "Compare usable capacity, interface compatibility, sustained performance, noise, power, warranty, and failure-recovery plan. SATA SSDs can be a strong upgrade for an older computer, while NVMe requires a compatible slot and may add little benefit to light office work.",
        keyPoints: ["SSD means faster access; HDD often means lower cost per large capacity.", "Neither technology replaces a separate backup.", "Check the computer's physical connector and interface before buying.", "A nearly full drive may perform differently from an empty-drive specification.", "Use an SSD for latency-sensitive work and an HDD when economical bulk storage is the priority."],
        related: ["ssd", "hdd", "backup", "computer-storage"]
    },
    "usb-c-thunderbolt": {
        title: "USB-C and Thunderbolt",
        category: "Computers",
        icon: "🔌",
        keywords: ["usb c", "usb-c", "thunderbolt", "usb4", "power delivery", "displayport alt mode"],
        quickAnswer: "USB-C is a connector shape, not one guaranteed speed or feature set. Thunderbolt is a higher-capability connection standard that uses compatible USB-C-shaped ports and cables; labels and device specifications matter.",
        howItWorks: "A USB-C port can carry different USB data rates, power delivery, display signals, or alternate modes depending on the device. Thunderbolt coordinates high-speed data, displays, and peripherals through a compatible controller, cable, and host port.",
        whyItMatters: "Two USB-C devices may charge but transfer at different speeds, support different displays, or lack video output entirely. Checking the exact port icon, manual, and cable rating avoids buying a dock or cable that cannot provide the expected result.",
        example: "Before purchasing a dock, verify the laptop port supports the needed display mode and power input, verify the dock's bandwidth and display limits, and use a cable rated for the required data and power level.",
        deepDive: "USB Power Delivery negotiates voltage and current within supported limits. USB4 and Thunderbolt versions have different requirements and optional capabilities. A passive or charge-only cable may not support high-speed data or multiple displays even if its connector fits.",
        keyPoints: ["USB-C describes a physical connector shape.", "Data speed, charging, and display support are separate capabilities.", "The host port, peripheral, cable, and dock must all support the desired feature.", "Use the manufacturer's specifications rather than connector appearance alone.", "High-power or high-speed cables may be labeled and cost more for a reason."],
        related: ["computer-ports", "computer-display", "computer-peripherals", "motherboard"]
    },
    "cpu-gpu-practical": {
        title: "CPU and GPU in Practice",
        category: "Computers",
        icon: "🧠",
        keywords: ["cpu gpu roles", "cpu versus gpu", "processor choice", "graphics workload", "bottleneck"],
        quickAnswer: "The CPU handles broad, flexible instruction work and coordinates the system; the GPU handles many parallel operations efficiently. A practical choice starts with the applications and workload, not with the idea that one processor replaces the other.",
        howItWorks: "The CPU runs the operating system and submits work. The GPU processes suitable parallel tasks such as rendering pixels, while the CPU continues handling game logic, application control, input, and tasks that do not parallelize well.",
        whyItMatters: "Games, editing, CAD, scientific tools, and AI workloads can be limited by different parts of the system. Matching the processor to the task avoids paying for unused graphics power or pairing a powerful GPU with a CPU that cannot feed it efficiently.",
        example: "Office work may run well on a modern CPU with integrated graphics. A 3D game may need a discrete GPU, while compiling code or running many virtual machines may benefit more from CPU cores and RAM.",
        deepDive: "Look at application-specific benchmarks, target resolution, quality settings, memory capacity, and sustained thermals. A reported 99% GPU use can be normal during a game; the useful question is whether frame times, image quality, and responsiveness meet the goal.",
        keyPoints: ["CPU and GPU have overlapping but different strengths.", "The best balance depends on the software and target workload.", "Integrated graphics can be sufficient for many everyday tasks.", "GPU memory, system RAM, and cooling can each become limits.", "Identify the bottleneck before choosing an upgrade."],
        related: ["cpu", "gpu", "ram", "computer-performance", "computer-cooling"]
    },
    troubleshooting: {
        title: "Computer Troubleshooting",
        category: "Technology",
        icon: "🧰",
        keywords: ["troubleshooting", "computer problems", "diagnosis", "debugging hardware", "fix computer"],
        quickAnswer: "Troubleshooting is a structured way to identify the cause of a problem, test a likely fix, and verify the result. Good troubleshooting changes one variable at a time and protects data before risky work.",
        howItWorks: "Describe the symptom and when it began, reproduce it safely, check recent changes, gather error messages and observable evidence, form a small hypothesis, test it, and document the result. Start with simple reversible checks before replacing parts or reinstalling software.",
        whyItMatters: "Guessing can erase evidence, create new failures, or waste money. A repeatable process makes it easier to distinguish a cable or configuration issue from a failing component or service outage.",
        example: "For a computer that will not connect to Wi-Fi, check whether other devices are affected, confirm the access point has power, inspect the device's network status, test a wired connection if possible, and only then change settings or reset equipment.",
        deepDive: "Back up important data, record settings, and note exact error text. Separate hardware, operating system, application, account, network, and external-service causes. Use logs and vendor documentation, avoid unsafe downloads, and stop when a repair risks electrical or personal safety.",
        keyPoints: ["Protect data before making substantial changes.", "Define the symptom and a successful outcome.", "Check simple causes such as power, cables, connections, permissions, and recent changes.", "Change one variable at a time and verify after each step.", "Document what worked so the problem can be recognized if it returns."],
        related: ["computer-performance", "device-drivers", "computer-security-update", "wifi", "debugging"]
    },
    "home-network-security": {
        title: "Home Network Security",
        category: "Cybersecurity",
        icon: "🏠",
        keywords: ["home network security", "secure wifi", "router security", "iot security", "guest network"],
        quickAnswer: "Home network security is the combination of secure router settings, protected accounts, updated devices, and sensible separation for guests or untrusted equipment.",
        howItWorks: "The router controls local connectivity, wireless authentication, address assignment, and often firewall and remote-management features. Each connected device still needs its own updates, account security, and safe application settings.",
        whyItMatters: "A home network may contain personal computers, phones, cameras, printers, smart appliances, and work devices. Weak defaults or an exposed management interface can create a path into several systems.",
        example: "Set a unique router administrator password, use a modern Wi-Fi security mode, update firmware, disable remote administration unless needed, create a guest or IoT network where practical, and review the connected-device list.",
        deepDive: "Use automatic updates when they are reliable, replace unsupported routers and devices, and avoid port forwarding unless you understand the service and can maintain it. A guest network is useful but not a guarantee of isolation; confirm the router's documented behavior and keep sensitive work off untrusted equipment.",
        keyPoints: ["Change default administrator credentials immediately.", "Use a strong unique Wi-Fi password and current security mode.", "Keep router and client-device firmware supported and updated.", "Disable unnecessary remote administration and port forwarding.", "Separate guests or lower-trust IoT devices when practical."],
        related: ["network-security", "wifi", "router", "firewall", "internet-of-things"]
    },
    accessibility: {
        title: "Technology Accessibility",
        category: "Technology",
        icon: "♿",
        keywords: ["accessibility", "assistive technology", "screen reader", "keyboard access", "captions", "inclusive design"],
        quickAnswer: "Accessibility means designing hardware, software, and content so people with different abilities can use them effectively. It benefits users with permanent, temporary, and situational limitations.",
        howItWorks: "Accessible systems provide multiple ways to perceive information and operate controls, such as keyboard navigation, screen-reader semantics, captions, sufficient contrast, scalable text, clear focus indicators, and alternatives to pointer-only or audio-only interaction.",
        whyItMatters: "Accessibility improves independence, reduces barriers, and often makes products clearer for everyone. It should be considered during design and testing rather than added only after a product is finished.",
        example: "A well-made form labels each input, supports keyboard completion, announces validation errors to assistive technology, preserves visible focus, and provides captions for instructional video.",
        deepDive: "Test with keyboard-only use, zoom and text resizing, high-contrast settings, screen readers, captions, reduced-motion preferences, and different input devices. Do not rely only on automated checkers: a person using assistive technology can reveal confusing order, unclear labels, or inaccessible workflows.",
        keyPoints: ["Accessibility includes perception, operation, comprehension, and compatibility.", "Keyboard access and meaningful labels are foundational.", "Captions and text alternatives make information available in more situations.", "Do not communicate important state by color, sound, or motion alone.", "Real-user testing complements automated accessibility checks."],
        related: ["html", "css", "javascript", "computer-input-output", "computer-peripherals"]
    },
    sensors: {
        title: "Sensors and Actuators",
        category: "Technology",
        icon: "📡",
        keywords: ["sensors", "actuators", "temperature sensor", "motion sensor", "embedded input", "output device"],
        quickAnswer: "A sensor measures a physical condition such as temperature, light, motion, or pressure; an actuator changes the physical world, for example by switching a relay, moving a motor, or lighting an LED.",
        howItWorks: "A sensor produces an electrical or digital signal that a controller reads. Software interprets the measurement, applies thresholds or control logic, and commands an actuator. Real systems account for sampling rate, calibration, noise, response time, and safe operating limits.",
        whyItMatters: "Sensors and actuators connect software to physical environments in appliances, vehicles, industrial systems, accessibility tools, and hobby projects. Incorrect measurements or unsafe outputs can damage equipment, so isolation and fail-safe behavior matter.",
        example: "A temperature sensor can report room temperature to a microcontroller, which turns a fan on above a chosen threshold and off after the temperature falls with hysteresis to prevent rapid cycling.",
        deepDive: "Analog sensors need suitable voltage ranges and analog-to-digital conversion; digital sensors may use buses such as I2C, SPI, or one-wire protocols. Calibrate when accuracy matters, debounce switches, filter noisy readings carefully, and never connect a high-power load directly to a controller pin unless the hardware is designed for it.",
        keyPoints: ["Sensors measure; actuators perform an action.", "Readings have range, resolution, accuracy, noise, and response-time limits.", "Controller pins usually cannot safely drive motors or mains-powered loads directly.", "Calibration and filtering should match the real use case.", "Design a safe state for missing, invalid, or out-of-range readings."],
        related: ["microcontroller", "embedded-systems", "internet-of-things", "computer-input-output"]
    },
    "microcontroller-projects": {
        title: "Microcontroller Projects",
        category: "Technology",
        icon: "🔧",
        keywords: ["microcontroller project", "arduino", "embedded project", "gpio", "maker electronics", "firmware"],
        quickAnswer: "A microcontroller project combines a small computer, firmware, power, inputs, and outputs to perform a focused task such as sensing, control, or automation.",
        howItWorks: "Firmware runs on the microcontroller, configures pins and peripherals, reads inputs, makes decisions, and drives outputs. A typical loop samples sensors, updates state, communicates when needed, and handles timing without blocking safety-critical behavior.",
        whyItMatters: "Microcontrollers are inexpensive and efficient for dedicated tasks, but they have limited memory, processing, and power budgets. Planning those constraints early produces more reliable projects than adding features without measuring resources.",
        example: "A data logger can read a temperature sensor every minute, timestamp the result, write it to storage, and enter a low-power sleep state between readings. Test behavior when the sensor is unplugged and storage is full.",
        deepDive: "Choose voltage levels, I/O current limits, pull-up or pull-down resistors, communication buses, power regulation, and a programming/debug path before wiring. Separate noisy or high-current loads, add appropriate protection, and design startup, brownout, watchdog, and fault behavior deliberately.",
        keyPoints: ["A microcontroller is a complete small control computer, not just a sensor.", "Read the electrical limits in the board and component datasheets.", "Use non-blocking timing when several tasks must remain responsive.", "Validate disconnected, noisy, low-power, and over-range conditions.", "Keep firmware, wiring, power, and enclosure design consistent with the environment."],
        related: ["microcontroller", "embedded-systems", "sensors", "computer-input-output", "programming"]
    },
    "cloud-service-basics": {
        title: "Cloud Service Basics",
        category: "Technology",
        icon: "☁️",
        keywords: ["cloud services", "cloud computing basics", "saas", "paas", "iaas", "cloud account"],
        quickAnswer: "A cloud service provides computing, storage, software, or platforms through a network-managed service rather than requiring every resource to run locally. The provider operates some layers; the customer remains responsible for others.",
        howItWorks: "A provider allocates shared infrastructure through software interfaces and manages physical facilities, networking, and some platform components. Depending on the service model, the customer configures applications, identities, data, permissions, and sometimes operating systems.",
        whyItMatters: "Cloud services can scale quickly and make collaboration or remote access convenient, but they also introduce costs, dependency on connectivity, account risk, data-location questions, and provider-specific configuration.",
        example: "A small team might use hosted email and file storage, while a developer deploys an application to a managed platform. In both cases, the team still needs strong account controls, data retention, and an exit or export plan.",
        deepDive: "Understand the shared-responsibility model, billing dimensions, backups, availability targets, identity roles, logging, data export, and service limits. A cloud-hosted file is not automatically backed up, and a highly available service is not necessarily protected from user deletion or account compromise.",
        keyPoints: ["Cloud means provider-managed resources accessed through a network, not magic or unlimited capacity.", "Responsibility is divided between provider and customer.", "Secure identities and permissions are central to cloud safety.", "Plan for cost, outages, data export, and account recovery.", "Use independent backups or versioning for important cloud data."],
        related: ["cloud-computing", "cloud-storage", "backup", "authentication", "authorization"]
    },
    "software-licensing": {
        title: "Software Licensing",
        category: "Software",
        icon: "📜",
        keywords: ["software license", "open source license", "proprietary software", "license terms", "software rights"],
        quickAnswer: "A software license states how software may be used, copied, modified, and shared. Owning a copy, paying a subscription, and owning copyright are different concepts.",
        howItWorks: "The copyright holder grants permissions and may impose conditions through a license. Proprietary licenses often limit redistribution or modification; open-source licenses grant defined rights subject to conditions such as attribution, notices, or sharing certain changes.",
        whyItMatters: "License terms affect whether software can be used commercially, bundled into a product, modified, redistributed, or installed on a number of devices. Compliance is part of responsible software use and development.",
        example: "Before including a third-party library in an application, record its license, version, required notices, and whether its conditions fit the application's distribution model. Keep that inventory updated when dependencies change.",
        deepDive: "Read the actual license and the project's notices rather than relying on a label alone. Check dependencies and transitive dependencies, distinguish source availability from permission, and ask qualified legal counsel about high-stakes distribution or unclear terms.",
        keyPoints: ["A license grants permissions; it does not necessarily transfer ownership.", "Open source does not mean there are no conditions.", "Keep license and attribution notices with redistributed software when required.", "Subscriptions may grant access without granting redistribution rights.", "Track dependency licenses as part of software maintenance."],
        related: ["open-source", "software", "applications", "software-development"]
    }
};
