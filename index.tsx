import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

// IMPORTANT: This is the backend API endpoint connected to your Google Sheet.
const GOOGLE_SHEET_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbwTAu-kNUcKjMojzCWI0nmdC1uzXW9FyBXqEf1kdASM_l5NlpqlIzPO2Y_bR40UYGCP/exec';

declare global {
  interface Window {
    jspdf: any;
  }
}

const allQuestions: { [key: string]: { id: number; question: string; options: { [key: string]: string }; correctAnswer: string }[] } = {
  "TLE 9": [
    { id: 1, question: "Which factor is NOT important when selecting a power supply unit (PSU) for a custom-built PC?", options: { a: "Total wattage needed", b: "The efficiency rating", c: "The color of the PSU", d: "The type of components being powered" }, correctAnswer: "c" },
    { id: 2, question: "What is the role of the GPU in a computer system?", options: { a: "Managing internet connections", b: "Running the operating system", c: "Rendering graphics and parallel processing tasks", d: "Storing data" }, correctAnswer: "c" },
    { id: 3, question: "Which operating system is known for its strong integration with Apple products?", options: { a: "Windows", b: "Linux", c: "macOS", d: "Chrome OS" }, correctAnswer: "c" },
    { id: 4, question: "Which security feature is commonly built into modern operating systems?", options: { a: "Built-in firewalls", b: "High-speed internet", c: "Gaming modes", d: "Multimedia editing software" }, correctAnswer: "a" },
    { id: 5, question: "What is NOT a common step when troubleshooting a new operating system installation?", options: { a: "Checking system requirements", b: "Verifying data backup", c: "Checking for IP conflicts", d: "Resolving boot issues" }, correctAnswer: "c" },
    { id: 6, question: "Which file system is used by Windows operating systems?", options: { a: "NTFS", b: "HFS+", c: "EXT4", d: "FAT32" }, correctAnswer: "a" },
    { id: 7, question: "What is a risk of not updating your operating system regularly?", options: { a: "Improved system performance", b: "Increased vulnerability to cyberattacks", c: "Better software compatibility", d: "Enhanced user experience" }, correctAnswer: "b" },
    { id: 8, question: "Which tool is commonly used to diagnose hardware failures in a computer system?", options: { a: "Multimeter", b: "Paintbrush", c: "Mouse", d: "Keyboard" }, correctAnswer: "a" },
    { id: 9, question: "What is the first step in a flowchart for troubleshooting network connectivity issues?", options: { a: "Checking physical connections", b: "Restarting the computer", c: "Updating the operating system", d: "Installing new software" }, correctAnswer: "a" },
    { id: 10, question: "Which diagnostic software tool is used to test computer memory?", options: { a: "MemTest86", b: "CrystalDiskInfo", c: "CPU-Z", d: "HWiNFO" }, correctAnswer: "a" },
    { id: 11, question: "What is NOT a symptom of a failing power supply?", options: { a: "Random shutdowns", b: "System instability", c: "Failure to boot", d: "Fast internet speed" }, correctAnswer: "d" },
    { id: 12, question: "Which is the final step in troubleshooting a non-booting computer?", options: { a: "Checking power supply", b: "Verifying connections", c: "Using bootable diagnostic tools", d: "Clearing BIOS/CMOS settings" }, correctAnswer: "c" },
    { id: 13, question: "What is one method to prevent electrostatic discharge (ESD) when handling computer components?", options: { a: "Using a metal brush", b: "Wearing anti-static wrist straps", c: "Keeping components in paper bags", d: "Using a wooden table" }, correctAnswer: "b" },
    { id: 14, question: "What is a risk associated with improper handling of computer hardware?", options: { a: "Enhanced performance", b: "Data loss", c: "Improved durability", d: "Faster boot times" }, correctAnswer: "b" },
    { id: 15, question: "Which item is NOT part of a safety checklist for setting up a computer lab?", options: { a: "Verifying electrical safety", b: "Ensuring proper cable management", c: "Setting up gaming stations", d: "Using ESD precautions" }, correctAnswer: "c" },
    { id: 16, question: "What environmental impact is associated with electronic waste?", options: { a: "Decreased water pollution", b: "Increased air quality", c: "Hazardous materials contamination", d: "Enhanced biodiversity" }, correctAnswer: "c" },
    { id: 17, question: "What is one precaution to take when working inside a computer case?", options: { a: "Plugging in the power", b: "Using proper tools", c: "Wearing gloves", d: "Touching sharp edges" }, correctAnswer: "b" },
    { id: 18, question: "Which computer case design offers the best airflow and cooling efficiency?", options: { a: "Mini-ITX", b: "Micro-ATX", c: "ATX", d: "SFF" }, correctAnswer: "c" },
    { id: 19, question: "Which CPU architecture is known for energy efficiency?", options: { a: "x86", b: "ARM", c: "RISC", d: "CISC" }, correctAnswer: "b" },
    { id: 20, question: "Which component is responsible for initializing and testing hardware components during boot-up?", options: { a: "Operating System", b: "BIOS/UEFI", c: "CPU", d: "RAM" }, correctAnswer: "b" },
    { id: 21, question: "What factor is NOT important when selecting RAM for a gaming PC?", options: { a: "RAM speed", b: "RAM capacity", c: "RAM type (DDR4, DDR5)", d: "RAM color" }, correctAnswer: "d" },
    { id: 22, question: "What is a disadvantage of using liquid cooling systems in high-performance PCs?", options: { a: "Improved cooling efficiency", b: "Higher cost", c: "Quieter operation", d: "Reduced thermal throttling" }, correctAnswer: "b" },
    { id: 23, question: "Why is thermal paste important in CPU cooling?", options: { a: "It provides electrical insulation", b: "It improves heat transfer between the CPU and cooler", c: "It increases the CPU's speed", d: "It protects the CPU from physical damage" }, correctAnswer: "b" },
    { id: 24, question: "Which factor is crucial when selecting a monitor for graphic design work?", options: { a: "Screen resolution", b: "Screen size", c: "Refresh rate", d: "Response time" }, correctAnswer: "a" },
    { id: 25, question: "Which storage solution is ideal for data accessibility and redundancy?", options: { a: "Local storage", b: "Cloud storage", c: "USB drives", d: "External hard drives" }, correctAnswer: "b" },
    { id: 26, question: "What is NOT a common step in resolving software conflicts in a multi-OS environment?", options: { a: "Verifying compatibility", b: "Updating software", c: "Checking physical connections", d: "Using virtualization tools" }, correctAnswer: "c" },
    { id: 27, question: "Which advantage does virtualization provide in modern computing?", options: { a: "Improved battery life", b: "Optimized resource allocation", c: "Enhanced graphics performance", d: "Reduced storage requirements" }, correctAnswer: "b" },
    { id: 28, question: "Why are driver updates important for system stability and performance?", options: { a: "They reduce internet speed", b: "They fix bugs and improve compatibility", c: "They increase battery consumption", d: "They decrease security" }, correctAnswer: "b" },
    { id: 29, question: "Which network topology offers the highest reliability and redundancy?", options: { a: "Star", b: "Mesh", c: "Ring", d: "Bus" }, correctAnswer: "b" },
    { id: 30, question: "What is NOT a recommended step in setting up a secure home Wi-Fi network?", options: { a: "Changing default settings", b: "Using strong passwords", c: "Disabling WPA3 encryption", d: "Setting up a guest network" }, correctAnswer: "c" },
    { id: 31, question: "Which is a drawback of cloud-based operating systems compared to traditional ones?", options: { a: "Easy updates", b: "Data synchronization", c: "Dependence on internet access", d: "Portability" }, correctAnswer: "c" },
    { id: 32, question: "What is the main function of firmware in hardware functionality?", options: { a: "Running applications", b: "Controlling hardware at a low level", c: "Facilitating OS-hardware communication", d: "Providing user-level functions" }, correctAnswer: "b" },
    { id: 33, question: "Which factor is NOT important in an effective backup solution for a small business?", options: { a: "Assessing data importance", b: "Choosing backup types", c: "Selecting storage mediums", d: "Improving internet speed" }, correctAnswer: "d" },
    { id: 34, question: "What is a benefit of liquid cooling over air cooling in PCs?", options: { a: "Simplicity", b: "Lower maintenance", c: "Superior performance", d: "Lower cost" }, correctAnswer: "c" },
    { id: 35, question: "What is a limitation of using open-source operating systems in educational settings?", options: { a: "Cost savings", b: "Customization", c: "Steeper learning curve", d: "Fostering learning" }, correctAnswer: "c" },
    { id: 36, question: "Which RAID configuration provides data redundancy and performance enhancement?", options: { a: "RAID 0", b: "RAID 1", c: "RAID 5", d: "RAID 10" }, correctAnswer: "d" },
    { id: 37, question: "What is the first step in a flowchart for addressing printer connectivity issues in a networked environment?", options: { a: "Restarting devices", b: "Checking physical connections", c: "Updating drivers", d: "Verifying network settings" }, correctAnswer: "b" },
    { id: 38, question: "Which computer form factor offers the most upgradability and ease of maintenance?", options: { a: "Tower", b: "Desktop", c: "All-in-one", d: "Mini-PC" }, correctAnswer: "a" },
    { id: 39, question: "Why is thermal management more critical in laptops compared to desktops?", options: { a: "Larger size", b: "Better airflow", c: "Compact spaces", d: "Higher power consumption" }, correctAnswer: "c" },
    { id: 40, question: "Which network protocol standardizes communication to ensure reliable data transfer?", options: { a: "TCP/IP", b: "HTTP", c: "FTP", d: "SSH" }, correctAnswer: "a" },
    { id: 41, question: "What is a key factor in setting up a dual-monitor workstation for productivity?", options: { a: "Selecting matching colors", b: "Configuring display settings", c: "Installing new software", d: "Using wireless monitors" }, correctAnswer: "b" },
    { id: 42, question: "Which power management setting extends laptop battery life but may reduce performance?", options: { a: "High performance mode", b: "Sleep mode", c: "Balanced mode", d: "Gaming mode" }, correctAnswer: "c" },
    { id: 43, question: "What is an advantage of using wireless peripherals over wired ones?", options: { a: "Lower cost", b: "Less latency", c: "Mobility and less clutter", d: "Stable connection" }, correctAnswer: "c" },
    { id: 44, question: "What is a key step in implementing a secure data backup strategy for a personal computer?", options: { a: "Disabling automatic updates", b: "Using encryption", c: "Increasing RAM", d: "Deleting old files" }, correctAnswer: "b" },
    { id: 45, question: "How can antivirus solutions impact system performance?", options: { a: "Improving battery life", b: "Reducing resource usage", c: "Causing system slowdown", d: "Enhancing graphics performance" }, correctAnswer: "c" },
    { id: 46, question: "Why is regular hardware maintenance important?", options: { a: "Increasing internet speed", b: "Enhancing graphics quality", c: "Preventing system failures", d: "Improving software performance" }, correctAnswer: "c" },
    { id: 47, question: "What is NOT a recommended step for safely disposing of old computer equipment?", options: { a: "Data wiping", b: "Removing and recycling batteries", c: "Following local e-waste regulations", d: "Throwing in the regular trash" }, correctAnswer: "d" },
    { id: 48, question: "What is the primary role of the motherboard in a computer system?", options: { a: "Storing data", b: "Managing power supply", c: "Housing the CPU, memory, and other essential components", d: "Providing internet connectivity" }, correctAnswer: "c" },
    { id: 49, question: "Which of the following scenarios would benefit most from using an SSD over an HDD?", options: { a: "Long-term data storage", b: "Budget-conscious large data storage", c: "Tasks requiring high-speed access like gaming and software development", d: "Archiving old files" }, correctAnswer: "c" },
    { id: 50, question: "What is a sign that you might need to upgrade your computer's RAM?", options: { a: "The computer frequently crashes", b: "The hard drive is full", c: "The monitor flickers", d: "The keyboard is unresponsive" }, correctAnswer: "a" },
  ],
  "ENGLISH 9": [
    { id: 1, question: "What is the main goal of journalistic writing?", options: { a: "To share imaginative stories with emotional depth", b: "To report events clearly and objectively", c: "To persuade readers to take action", d: "To describe personal experiences in detail" }, correctAnswer: "b" },
    { id: 2, question: "Which excerpt best represents literary writing?", options: { a: "“The report outlined the economic trends of the past year.”", b: "“The sun dipped below the horizon, painting the sky in amber.”", c: "“The manual explained how to install the software.”", d: "“The article summarized the latest health guidelines.”" }, correctAnswer: "b" },
    { id: 3, question: "What type of writing is this excerpt? “Global warming continues to affect polar ice caps, leading to rising sea levels and habitat loss for Arctic species.”", options: { a: "Informative", b: "Journalistic", c: "Literary", d: "Narrative" }, correctAnswer: "a" },
    { id: 4, question: "What type of writing is this excerpt? “The mayor announced new policies to address traffic congestion during a press briefing held Monday morning.”", options: { a: "Informative", b: "Journalistic", c: "Literary", d: "Narrative" }, correctAnswer: "b" },
    { id: 5, question: "What type of writing is this excerpt? “The wind howled through the trees as shadows danced across the forest floor, whispering secrets of the night.”", options: { a: "Informative", b: "Journalistic", c: "Literary", d: "Narrative" }, correctAnswer: "c" },
    { id: 6, question: "What type of writing is this excerpt? “Photosynthesis is the process by which green plants convert sunlight into energy, using carbon dioxide and water.”", options: { a: "Informative", b: "Journalistic", c: "Literary", d: "Narrative" }, correctAnswer: "a" },
    { id: 7, question: "What does the connector “Although” signal in this sentence? “Although the weather was cold, the hikers continued their journey.”", options: { a: "A comparison between ideas", b: "A contrast between ideas", c: "A cause-and-effect relationship", d: "A conclusion to the idea" }, correctAnswer: "b" },
    { id: 8, question: "What is the function of the signal word “Therefore”? “The experiment failed to produce results; therefore, the hypothesis was rejected.”", options: { a: "To show contrast", b: "To introduce a new idea", c: "To indicate a result", d: "To provide an example" }, correctAnswer: "c" },
    { id: 9, question: "What does the connector “Meanwhile” indicate in this sentence? “Meanwhile, the other team prepared their presentation in the adjacent room.”", options: { a: "A conclusion to the idea", b: "A cause-and-effect relationship", c: "A simultaneous action", d: "A contrast between ideas" }, correctAnswer: "c" },
    { id: 10, question: "Which phrase appeals to the sense of sound?", options: { a: "“The leaves shimmered in the sunlight.”", b: "“The aroma of cinnamon filled the air.”", c: "“The thunder roared across the valley.”", d: "“The velvet curtain brushed against her skin.”" }, correctAnswer: "c" },
    { id: 11, question: "What sensory image is used in this phrase? “The icy water stung her fingertips as she reached into the stream.”", options: { a: "Sight", b: "Sound", c: "Touch", d: "Smell" }, correctAnswer: "c" },
    { id: 12, question: "Which phrase uses the sense of smell?", options: { a: "“The scent of jasmine lingered in the hallway.”", b: "“The lanterns glowed softly in the dark.”", c: "“The floor creaked beneath her steps.”", d: "“The blanket felt warm against her skin.”" }, correctAnswer: "a" },
    { id: 13, question: "Which excerpt evokes a sense of touch?", options: { a: "“The stars twinkled above the quiet town.”", b: "“The perfume drifted through the open window.”", c: "“The violin played a haunting melody.”", d: "“The silk scarf slid smoothly across her neck.”" }, correctAnswer: "d" },
    { id: 14, question: "What word formation process is used in “brunch”?", options: { a: "Acronym", b: "Blending", c: "Compounding", d: "Clipping" }, correctAnswer: "b" },
    { id: 15, question: "What process formed the word “email”?", options: { a: "Acronym", b: "Blending", c: "Compounding", d: "Clipping" }, correctAnswer: "c" },
    { id: 16, question: "What type of word formation is “gym” from “gymnasium”?", options: { a: "Acronym", b: "Blending", c: "Compounding", d: "Clipping" }, correctAnswer: "d" },
    { id: 17, question: "What process formed the word “radar”?", options: { a: "Acronym", b: "Blending", c: "Compounding", d: "Clipping" }, correctAnswer: "a" },
    { id: 18, question: "What is the tone of this excerpt? “She stared at the empty chair, memories flooding back with every tick of the clock.”", options: { a: "Joyful and lively", b: "Melancholic and reflective", c: "Angry and intense", d: "Humorous and light hearted" }, correctAnswer: "b" },
    { id: 19, question: "What mood does the author create in this excerpt? “The fog wrapped around the village like a blanket, muffling every sound.”", options: { a: "Hopeful", b: "Excited", c: "Nostalgic", d: "Fearful" }, correctAnswer: "d" },
    { id: 20, question: "Which sentence uses imagery to enhance the mood?", options: { a: "“The candle flickered, casting shadows that danced on the walls.”", b: "“She sat quietly in the room.”", c: "“The door was slightly open.”", d: "“He looked out the window.”" }, correctAnswer: "a" },
    { id: 21, question: "How does the description of “wrinkled hands folded in her lap” contribute to the mood?", options: { a: "It adds a sense of hopefulness", b: "It enhances the sense of warmth and comfort", c: "It deepens the feeling of nostalgia and reflection", d: "It creates a feeling of suspense" }, correctAnswer: "c" },
    { id: 22, question: "Which word best describes the tone of “a gentle smile played on her lips”?", options: { a: "Melancholic", b: "Cheerful", c: "Intense", d: "Angry" }, correctAnswer: "b" },
    { id: 23, question: "Why does the author use evocative language in this excerpt?", options: { a: "To create a suspenseful atmosphere", b: "To engage readers in an exciting plot", c: "To enhance the sense of nostalgia and reflection", d: "To describe a character’s physical appearance" }, correctAnswer: "c" },
    { id: 24, question: "What is the effect of the imagery “the fire crackled softly”?", options: { a: "It creates a sense of tension", b: "It contrasts with the melancholy mood", c: "It adds a sense of excitement", d: "It describes the setting in detail" }, correctAnswer: "d" },
    { id: 25, question: "What are sonnets often used to explore?", options: { a: "Everyday life or daily routine", b: "Historical events or past occurrences", c: "Themes of love, beauty, and mortality", d: "Scientific discoveries" }, correctAnswer: "c" },
    { id: 26, question: "What is a haiku typically used to capture?", options: { a: "A long and complex narrative", b: "A fleeting moment in nature", c: "Historical events or past occurrences", d: "Complex emotional themes" }, correctAnswer: "b" },
    { id: 27, question: "Which of the following is true about free verse poetry?", options: { a: "It allows for greater freedom and flexibility", b: "It adheres to a specific meter and rhyme scheme", c: "It often features strict syllable patterns", d: "It must follow traditional poetic forms" }, correctAnswer: "a" },
    { id: 28, question: "Which of the following is a common characteristic of a limerick?", options: { a: "It tells a long story or narrative", b: "It often features a serious tone", c: "It follows a complex meter rhyming pattern", d: "It usually has a whimsical or funny tone" }, correctAnswer: "d" },
    { id: 29, question: "What type of poem is this excerpt? “Shall I compare thee to a summer’s day?”", options: { a: "Free verse", b: "Haiku", c: "Limerick", d: "Sonnet" }, correctAnswer: "d" },
    { id: 30, question: "What type of poem is this excerpt? “An old silent pond... / A frog jumps into the pond— / Splash! Silence again.”", options: { a: "Free verse", b: "Haiku", c: "Limerick", d: "Sonnet" }, correctAnswer: "b" },
    { id: 31, question: "What type of poem is this excerpt? “There once was a man from Kent / Whose nose was incredibly bent.”", options: { a: "Free verse", b: "Haiku", c: "Limerick", d: "Sonnet" }, correctAnswer: "c" },
    { id: 32, question: "What type of poem is this excerpt? “The wind speaks softly / Through the trees and over hills / Whispering secrets.”", options: { a: "Haiku", b: "Free verse", c: "Limerick", d: "Sonnet" }, correctAnswer: "a" },
    { id: 33, question: "What type of context clue is used here? “The arboretum, a place where trees and shrubs are cultivated, was open to the public.”", options: { a: "Definition", b: "Synonym", c: "Antonym", d: "Restatement" }, correctAnswer: "a" },
    { id: 34, question: "What type of context clue is used here? “Unlike the vibrant colors of spring, the landscape was dull and lifeless.”", options: { a: "Definition", b: "Synonym", c: "Antonym", d: "Restatement" }, correctAnswer: "c" },
    { id: 35, question: "What type of context clue is used here? “She was elated—so happy she could hardly speak.”", options: { a: "Definition", b: "Restatement", c: "Synonym", d: "Antonym" }, correctAnswer: "c" },
    { id: 36, question: "What is the effect of using imagery in this sentence? “The sky turned a deep shade of violet as the sun disappeared.”", options: { a: "It creates a sense of humor", b: "It provides factual information", c: "It explains a scientific process", d: "It helps the reader visualize the scene" }, correctAnswer: "d" },
    { id: 37, question: "What literary device is used in “The stars danced playfully”?", options: { a: "Simile", b: "Metaphor", c: "Imagery", d: "Personification" }, correctAnswer: "d" },
    { id: 38, question: "What literary device is used in “Her smile was sunshine”?", options: { a: "Simile", b: "Metaphor", c: "Imagery", d: "Personification" }, correctAnswer: "b" },
    { id: 39, question: "What literary device is used in “The leaves whispered secrets”?", options: { a: "Simile", b: "Metaphor", c: "Imagery", d: "Personification" }, correctAnswer: "d" },
    { id: 40, question: "What literary device is used in “The mountain stood like a giant”?", options: { a: "Simile", b: "Metaphor", c: "Imagery", d: "Personification" }, correctAnswer: "a" },
    { id: 41, question: "What is the role of the heading “Causes of Climate Change”?", options: { a: "Title", b: "Subheading", c: "Overview", d: "Illustration" }, correctAnswer: "b" },
    { id: 42, question: "What is the role of subheadings in a text?", options: { a: "To provide an overview of the text", b: "To serve as the main title for the text", c: "To offer visual aids for the readers", d: "To organize the content into sections" }, correctAnswer: "d" },
    { id: 43, question: "How do illustrations help the reader?", options: { a: "By summarizing the content", b: "By providing a main title", c: "By visually representing key concepts", d: "By guiding the reader through sections" }, correctAnswer: "c" },
    { id: 44, question: "What is the purpose of an overview in a chapter?", options: { a: "To provide a detailed explanation", b: "To introduce the main points", c: "To offer a conclusion", d: "To list sources used" }, correctAnswer: "b" },
    { id: 45, question: "What does maintaining the original meaning mean?", options: { a: "Changing the main idea of the text", b: "Keeping the core idea unchanged", c: "Ignoring the source material", d: "Using different examples" }, correctAnswer: "b" },
    { id: 46, question: "What is the purpose of paraphrasing?", options: { a: "To copy the text exactly", b: "To change the meaning of the text", c: "To blend information smoothly", d: "To omit the source" }, correctAnswer: "c" },
    { id: 47, question: "What is one benefit of paraphrasing?", options: { a: "It increases the length", b: "It avoids plagiarism", c: "It simplifies the text", d: "It makes the text harder" }, correctAnswer: "b" },
    { id: 48, question: "What does rephrase the original text mean?", options: { a: "To quote it directly", b: "To summarize it briefly", c: "To use synonyms and structure", d: "To change the meaning of the text" }, correctAnswer: "c" },
    { id: 49, question: "What best describes paraphrasing?", options: { a: "To provide a brief overview", b: "To restate in your own words", c: "To highlight key points in the text", d: "To quote the text exactly" }, correctAnswer: "b" },
    { id: 50, question: "Why is it important to cite sources when paraphrasing?", options: { a: "To give credit", b: "To add credibility", c: "To avoid plagiarism", d: "All of the above" }, correctAnswer: "d" },
  ],
  "TLE 8": [
    { id: 1, question: "A 1080p video is being edited for social media where bandwidth is limited. What should be done to optimize the file?", options: { a: "Export it in a lower resolution and use compression without losing much quality", b: "Export it in 4K for the highest quality possible", c: "Save it only as a raw file", d: "Add more effects to increase the size" }, correctAnswer: "a" },
    { id: 2, question: "You are editing a promotional video for a school event using video clips, background music, and animations. How can you ensure accessibility for all viewers?", options: { a: "Add subtitles, clear visuals, and balance audio levels", b: "Add as many flashy effects as possible", c: "Remove background music entirely", d: "Use only text instead of video" }, correctAnswer: "a" },
    { id: 3, question: "A business wants to produce a product demo video using multimedia materials. Which workflow would you recommend for professional results?", options: { a: "Plan storyboard → Gather video, images, audio → Edit using timeline → Add effects and text → Export in suitable format", b: "Skip planning → Add random clips → Export immediately", c: "Record only one clip and post without editing", d: "Use screenshots only without narration" }, correctAnswer: "a" },
    { id: 4, question: "Which group below lists only social media platforms commonly used for marketing?", options: { a: "Facebook, Instagram, TikTok", b: "Gmail, Twitter, Instagram", c: "TikTok, Word, Excel", d: "LinkedIn, Telegram, MS Paint" }, correctAnswer: "a" },
    { id: 5, question: "Compared to social media marketing, email marketing is generally:", options: { a: "Less personalized and more expensive", b: "More personalized and less expensive", c: "More personalized and more expensive", d: "Less personalized and less expensive" }, correctAnswer: "b" },
    { id: 6, question: "How does Google Analytics help in evaluating online marketing campaigns?", options: { a: "It prints brochures for the company.", b: "It provides real-time data on website visitors and their behavior.", c: "It designs company logos.", d: "It sends advertisements to customers." }, correctAnswer: "b" },
    { id: 7, question: "If a small café wants to target young professionals nearby, the best ICT-based strategy would be:", options: { a: "Use radio jingles only", b: "Create engaging TikTok and Instagram posts, run location-based Facebook ads", c: "Send flyers to random houses in another city", d: "Use only printed posters in the café" }, correctAnswer: "b" },
    { id: 8, question: "In the long term, ICT tools in marketing will most likely:", options: { a: "Eliminate all traditional marketing immediately", b: "Replace traditional marketing entirely within a year", c: "Complement and sometimes replace traditional marketing, making campaigns faster and measurable", d: "Have no effect on marketing method" }, correctAnswer: "c" },
    { id: 9, question: "Which of the following best describes digital citizenship?", options: { a: "A government-issued ID for online transactions", b: "Responsible and ethical use of technology", c: "A license to post anything online without rules", d: "The ability to fix computers" }, correctAnswer: "b" },
    { id: 10, question: "Which is an example of a current event related to digital citizenship?", options: { a: "Launch of a new eco-friendly bus route", b: "A major data breach affecting millions of social media users", c: "The opening of a new sports complex", d: "Discovery of a new species of bird" }, correctAnswer: "b" },
    { id: 11, question: "Which of the following actions shows good digital citizenship when discussing current events online?", options: { a: "Sharing articles without checking the source", b: "Respecting differing opinions and fact-checking before posting", c: "Using offensive language against people you disagree with", d: "Spreading unverified rumors to get more likes" }, correctAnswer: "b" },
    { id: 12, question: "Which set of digital citizenship principles applies when reacting to a controversial news post?", options: { a: "Respect, empathy, and critical thinking", b: "Popularity, speed, and anonymity", c: "Secrecy, copying, and control", d: "Competition, self-promotion, and influence" }, correctAnswer: "a" },
    { id: 13, question: "Why is fact-checking important when posting about current events online?", options: { a: "It makes posts more entertaining", b: "It prevents the spread of misinformation and protects credibility", c: "It guarantees more likes and shares", d: "It ensures the post is popular with friends" }, correctAnswer: "b" },
    { id: 14, question: "A viral video misrepresents a recent event. As a responsible digital citizen, what is the best response?", options: { a: "Share the video to join the discussion", b: "Ignore the misinformation and avoid reporting it", c: "Verify the facts and report the misleading content", d: "Add your own opinion without confirming the facts" }, correctAnswer: "c" },
    { id: 15, question: "A news article about cyber bullying trends among teens has gone viral. What could you propose to promote responsible online behavior in your school?", options: { a: "Host a school seminar on online etiquette and mental health", b: "Ignore the issue since it’s outside of school hours", c: "Let students post anything they want", d: "Punish everyone who uses social media" }, correctAnswer: "a" },
    { id: 16, question: "How can reflecting on current events improve your own digital citizenship?", options: { a: "It helps you understand laws and ethical standards in digital spaces and apply them in real life", b: "It makes you popular online", c: "It allows you to post more controversial opinions", d: "It encourages you to spend more time on social media" }, correctAnswer: "a" },
    { id: 17, question: "Which Philippine law focuses on protecting the privacy of personal data in ICT systems?", options: { a: "Cybercrime Prevention Act of 2012 (RA 10175)", b: "Data Privacy Act of 2012 (RA 10173)", c: "Intellectual Property Code (RA 8293)", d: "E-Commerce Act of 2000 (RA 8792)" }, correctAnswer: "b" },
    { id: 18, question: "RA 10175 is more commonly known as:", options: { a: "Cybercrime Prevention Act of 2012", b: "Anti-Online Fraud Act", c: "Computer Literacy Promotion Act", d: "Anti-Illegal Downloading Act" }, correctAnswer: "a" },
    { id: 19, question: "Which of the following is covered under the Cybercrime Prevention Act?", options: { a: "Hacking and cybersex", b: "Cyberlibel", c: "Identity theft", d: "All of the above" }, correctAnswer: "d" },
    { id: 20, question: "Which ICT-related law regulates online transactions and recognizes electronic documents as legally valid?", options: { a: "Data Privacy Act of 2012", b: "Cybercrime Prevention Act of 2012", c: "E-Commerce Act of 2000", d: "Intellectual Property Code" }, correctAnswer: "c" },
    { id: 21, question: "How does the Data Privacy Act protect ICT users?", options: { a: "By making all social media posts private by default", b: "By requiring organizations to secure and manage personal data responsibly", c: "By banning all online advertisements", d: "By promoting free internet access for all" }, correctAnswer: "b" },
    { id: 22, question: "Why is it important for ICT professionals to know the Intellectual Property Code (RA 8293)?", options: { a: "To protect their own creative works and avoid violating others’ rights", b: "To freely copy and distribute software without permission", c: "To block websites they dislike", d: "To avoid using any technology at all" }, correctAnswer: "a" },
    { id: 23, question: "A student designs an original mobile app and uploads it online. Which legal basis is most relevant to protect the student’s ownership rights?", options: { a: "E-Commerce Act of 2000", b: "Cybercrime Prevention Act of 2012", c: "Intellectual Property Code (RA 8293)", d: "Data Privacy Act of 2012" }, correctAnswer: "c" },
    { id: 24, question: "If you are an ICT entrepreneur handling customer data and selling digital products, which combination of laws should you comply with for both security and legality?", options: { a: "Cybercrime Prevention Act + Data Privacy Act + Intellectual Property Code + E-Commerce Act", b: "Only Cybercrime Prevention Act", c: "Only E-Commerce Act", d: "Only Data Privacy Act" }, correctAnswer: "a" },
    { id: 25, question: "Which device is used to convert digital signals into a form that can be transmitted over the internet?", options: { a: "Printer", b: "Scanner", c: "Modem", d: "Webcam" }, correctAnswer: "c" },
    { id: 26, question: "Which ICT equipment is primarily used for capturing video during online meetings?", options: { a: "Mouse", b: "Webcam", c: "Projector", d: "Router" }, correctAnswer: "b" },
    { id: 27, question: "Which of the following are examples of input devices?", options: { a: "Keyboard, mouse, scanner", b: "Monitor, printer, speakers", c: "Hard drive, SSD, flash drive", d: "Modem, router, switch" }, correctAnswer: "a" },
    { id: 28, question: "Which group lists only networking equipment?", options: { a: "Router, switch, hub", b: "Keyboard, monitor, mouse", c: "Projector, speaker, webcam", d: "CPU, SSD, RAM" }, correctAnswer: "a" },
    { id: 29, question: "Why is a UPS (Uninterruptible Power Supply) important for ICT equipment?", options: { a: "It speeds up internet connection", b: "It prevents data loss during sudden power interruptions", c: "It cools down the CPU", d: "It increases computer processing speed" }, correctAnswer: "b" },
    { id: 30, question: "How are a router and a switch different in an ICT setup?", options: { a: "A router connects multiple networks, while a switch connects devices within the same network", b: "A router only connects computers to printers, while a switch connects to the internet", c: "A router stores data, while a switch processes data", d: "A router is an input device, while a switch is an output device" }, correctAnswer: "a" },
    { id: 31, question: "You are setting up an ICT laboratory. Which combination of tools and equipment would you prioritize for both teaching and practical computer use?", options: { a: "Desktop computers, projector, router, UPS", b: "Typewriter, whiteboard, filing cabinet, stapler", c: "Laptop, modem, coffee maker, speakers", d: "Mobile phone, scissors, printer, chalkboard" }, correctAnswer: "a" },
    { id: 32, question: "A school plans to offer an online course. Aside from computers, which additional ICT equipment is essential for high-quality live teaching?", options: { a: "Projector and marker pen", b: "Webcam, headset with microphone, stable router", c: "Filing cabinet and stapler", d: "Scanner and paper cutter" }, correctAnswer: "b" },
    { id: 33, question: "Which software is primarily used for creating and editing text documents?", options: { a: "Microsoft Word", b: "Adobe Photoshop", c: "AutoCAD", d: "VLC Media Player" }, correctAnswer: "a" },
    { id: 34, question: "Which type of software is Adobe Photoshop?", options: { a: "Spreadsheet software", b: "Database management software", c: "Image editing software", d: "Web browser" }, correctAnswer: "c" },
    { id: 35, question: "Which of the following are examples of presentation software?", options: { a: "Microsoft PowerPoint, Google Slides, Canva", b: "Adobe Illustrator, CorelDRAW, Paint", c: "Mozilla Firefox, Google Chrome, Safari", d: "Microsoft Excel, Google Sheets, LibreOffice Calc" }, correctAnswer: "a" },
    { id: 36, question: "Which set of software is best suited for video editing tasks?", options: { a: "Adobe Premiere Pro, Final Cut Pro, Filmora", b: "Microsoft Word, Pages, Notepad", c: "VLC, Windows Media Player, Spotify", d: "Photoshop, Lightroom, GIMP" }, correctAnswer: "a" },
    { id: 37, question: "Why is it important to choose the right software for a specific task?", options: { a: "It makes the project look fancier", b: "It saves time, ensures efficiency, and produces quality output", c: "It makes the computer run slower", d: "It allows more games to be installed" }, correctAnswer: "b" },
    { id: 38, question: "If you need to analyze numerical data and create graphs, which software is most appropriate?", options: { a: "Microsoft PowerPoint", b: "Google Sheets", c: "Adobe Illustrator", d: "Zoom" }, correctAnswer: "b" },
    { id: 39, question: "Which software is commonly used for vector-based graphic design?", options: { a: "Adobe Illustrator", b: "Adobe Photoshop", c: "Canva", d: "Microsoft Word" }, correctAnswer: "a" },
    { id: 40, question: "What is the main purpose of graphic design tools?", options: { a: "To play video games", b: "To create, edit, and enhance visual content", c: "To browse websites", d: "To store files and folders" }, correctAnswer: "b" },
    { id: 41, question: "Which of the following are examples of raster-based graphic design tools?", options: { a: "Adobe Photoshop, GIMP, Corel PHOTO-PAINT", b: "Adobe Illustrator, CorelDRAW, Inkscape", c: "Canva, Google Docs, MS Paint", d: "VLC Media Player, Audacity, Zoom" }, correctAnswer: "a" },
    { id: 42, question: "Which features are commonly found in most professional graphic design software?", options: { a: "Layer management, color correction, typography tools", b: "Antivirus protection, encryption, file compression", c: "Social media scheduling, analytics, reporting", d: "Data entry forms, spreadsheets, charts" }, correctAnswer: "a" },
    { id: 43, question: "Why is choosing the right file format important in graphic production?", options: { a: "It changes the color of the design", b: "It affects quality, compatibility, and file size", c: "It prevents computer viruses", d: "It makes the design more colorful" }, correctAnswer: "b" },
    { id: 44, question: "A designer wants to create a logo that must be scaled without losing quality. Which type of graphic should they use?", options: { a: "Raster graphics (JPEG, PNG)", b: "Vector graphics (SVG, AI)", c: "Animated GIF", d: "Video file (MP4)" }, correctAnswer: "b" },
    { id: 45, question: "A school organization wants a poster for an event that will be printed and shared online. Which combination of tools and export formats would be most appropriate?", options: { a: "Adobe Photoshop for editing, save as PNG for web, PDF for print", b: "Microsoft Word for design, save as DOCX", c: "Canva for design, save only as JPEG", d: "Notepad for design, save as TXT" }, correctAnswer: "a" },
    { id: 46, question: "You are tasked to create social media graphics for a marketing campaign. How would you ensure consistent branding across all platforms?", options: { a: "Use a style guide with defined fonts, colors, and layouts in all designs", b: "Use random fonts and colors for variety", c: "Create each graphic without templates", d: "Change the logo placement in every post" }, correctAnswer: "a" },
    { id: 47, question: "Which software is widely used for professional video editing?", options: { a: "Microsoft PowerPoint", b: "Adobe Premiere Pro", c: "Canva", d: "Google Docs" }, correctAnswer: "b" },
    { id: 48, question: "What is the primary purpose of video editing?", options: { a: "To capture raw footage", b: "To arrange, enhance, and combine multimedia elements into a cohesive final product", c: "To store large files", d: "To browse the internet" }, correctAnswer: "b" },
    { id: 49, question: "Which of the following are common multimedia elements in video editing?", options: { a: "Text, images, audio, and video clips", b: "Emails, spreadsheets, and forms", c: "Antivirus software, browsers, and PDF files", d: "Routers, cables, and switches" }, correctAnswer: "a" },
    { id: 50, question: "Why is it important to match audio with video during editing?", options: { a: "It makes the file size smaller", b: "It creates a smooth and immersive viewing experience", c: "It speeds up the rendering process", d: "It reduces the number of transitions needed" }, correctAnswer: "b" },
  ],
  "TLE 10": [
    { id: 1, question: "A 1080p video is being edited for social media where bandwidth is limited. What should be done to optimize the file?", options: { a: "Export it in a lower resolution and use compression without losing much quality", b: "Export it in 4K for the highest quality possible", c: "Save it only as a raw file", d: "Add more effects to increase the size" }, correctAnswer: "a" },
    { id: 2, question: "You are editing a promotional video for a school event using video clips, background music, and animations. How can you ensure accessibility for all viewers?", options: { a: "Add subtitles, clear visuals, and balance audio levels", b: "Add as many flashy effects as possible", c: "Remove background music entirely", d: "Use only text instead of video" }, correctAnswer: "a" },
    { id: 3, question: "A business wants to produce a product demo video using multimedia materials. Which workflow would you recommend for professional results?", options: { a: "Plan storyboard → Gather video, images, audio → Edit using timeline → Add effects and text → Export in suitable format", b: "Skip planning → Add random clips → Export immediately", c: "Record only one clip and post without editing", d: "Use screenshots only without narration" }, correctAnswer: "a" },
    { id: 4, question: "Which group below lists only social media platforms commonly used for marketing?", options: { a: "Facebook, Instagram, TikTok", b: "Gmail, Twitter, Instagram", c: "TikTok, Word, Excel", d: "LinkedIn, Telegram, MS Paint" }, correctAnswer: "a" },
    { id: 5, question: "Compared to social media marketing, email marketing is generally:", options: { a: "Less personalized and more expensive", b: "More personalized and less expensive", c: "More personalized and more expensive", d: "Less personalized and less expensive" }, correctAnswer: "b" },
    { id: 6, question: "How does Google Analytics help in evaluating online marketing campaigns?", options: { a: "It prints brochures for the company.", b: "It provides real-time data on website visitors and their behavior.", c: "It designs company logos.", d: "It sends advertisements to customers." }, correctAnswer: "b" },
    { id: 7, question: "If a small café wants to target young professionals nearby, the best ICT-based strategy would be:", options: { a: "Use radio jingles only", b: "Create engaging TikTok and Instagram posts, run location-based Facebook ads", c: "Send flyers to random houses in another city", d: "Use only printed posters in the café" }, correctAnswer: "b" },
    { id: 8, question: "In the long term, ICT tools in marketing will most likely:", options: { a: "Eliminate all traditional marketing immediately", b: "Replace traditional marketing entirely within a year", c: "Complement and sometimes replace traditional marketing, making campaigns faster and measurable", d: "Have no effect on marketing method" }, correctAnswer: "c" },
    { id: 9, question: "Which of the following best describes digital citizenship?", options: { a: "A government-issued ID for online transactions", b: "Responsible and ethical use of technology", c: "A license to post anything online without rules", d: "The ability to fix computers" }, correctAnswer: "b" },
    { id: 10, question: "Which is an example of a current event related to digital citizenship?", options: { a: "Launch of a new eco-friendly bus route", b: "A major data breach affecting millions of social media users", c: "The opening of a new sports complex", d: "Discovery of a new species of bird" }, correctAnswer: "b" },
    { id: 11, question: "Which of the following actions shows good digital citizenship when discussing current events online?", options: { a: "Sharing articles without checking the source", b: "Respecting differing opinions and fact-checking before posting", c: "Using offensive language against people you disagree with", d: "Spreading unverified rumors to get more likes" }, correctAnswer: "b" },
    { id: 12, question: "Which set of digital citizenship principles applies when reacting to a controversial news post?", options: { a: "Respect, empathy, and critical thinking", b: "Popularity, speed, and anonymity", c: "Secrecy, copying, and control", d: "Competition, self-promotion, and influence" }, correctAnswer: "a" },
    { id: 13, question: "Why is fact-checking important when posting about current events online?", options: { a: "It makes posts more entertaining", b: "It prevents the spread of misinformation and protects credibility", c: "It guarantees more likes and shares", d: "It ensures the post is popular with friends" }, correctAnswer: "b" },
    { id: 14, question: "A viral video misrepresents a recent event. As a responsible digital citizen, what is the best response?", options: { a: "Share the video to join the discussion", b: "Ignore the misinformation and avoid reporting it", c: "Verify the facts and report the misleading content", d: "Add your own opinion without confirming the facts" }, correctAnswer: "c" },
    { id: 15, question: "A news article about cyber bullying trends among teens has gone viral. What could you propose to promote responsible online behavior in your school?", options: { a: "Host a school seminar on online etiquette and mental health", b: "Ignore the issue since it’s outside of school hours", c: "Let students post anything they want", d: "Punish everyone who uses social media" }, correctAnswer: "a" },
    { id: 16, question: "How can reflecting on current events improve your own digital citizenship?", options: { a: "It helps you understand laws and ethical standards in digital spaces and apply them in real life", b: "It makes you popular online", c: "It allows you to post more controversial opinions", d: "It encourages you to spend more time on social media" }, correctAnswer: "a" },
    { id: 17, question: "Which Philippine law focuses on protecting the privacy of personal data in ICT systems?", options: { a: "Cybercrime Prevention Act of 2012 (RA 10175)", b: "Data Privacy Act of 2012 (RA 10173)", c: "Intellectual Property Code (RA 8293)", d: "E-Commerce Act of 2000 (RA 8792)" }, correctAnswer: "b" },
    { id: 18, question: "RA 10175 is more commonly known as:", options: { a: "Cybercrime Prevention Act of 2012", b: "Anti-Online Fraud Act", c: "Computer Literacy Promotion Act", d: "Anti-Illegal Downloading Act" }, correctAnswer: "a" },
    { id: 19, question: "Which of the following is covered under the Cybercrime Prevention Act?", options: { a: "Hacking and cybersex", b: "Cyberlibel", c: "Identity theft", d: "All of the above" }, correctAnswer: "d" },
    { id: 20, question: "Which ICT-related law regulates online transactions and recognizes electronic documents as legally valid?", options: { a: "Data Privacy Act of 2012", b: "Cybercrime Prevention Act of 2012", c: "E-Commerce Act of 2000", d: "Intellectual Property Code" }, correctAnswer: "c" },
    { id: 21, question: "How does the Data Privacy Act protect ICT users?", options: { a: "By making all social media posts private by default", b: "By requiring organizations to secure and manage personal data responsibly", c: "By banning all online advertisements", d: "By promoting free internet access for all" }, correctAnswer: "b" },
    { id: 22, question: "Why is it important for ICT professionals to know the Intellectual Property Code (RA 8293)?", options: { a: "To protect their own creative works and avoid violating others’ rights", b: "To freely copy and distribute software without permission", c: "To block websites they dislike", d: "To avoid using any technology at all" }, correctAnswer: "a" },
    { id: 23, question: "A student designs an original mobile app and uploads it online. Which legal basis is most relevant to protect the student’s ownership rights?", options: { a: "E-Commerce Act of 2000", b: "Cybercrime Prevention Act of 2012", c: "Intellectual Property Code (RA 8293)", d: "Data Privacy Act of 2012" }, correctAnswer: "c" },
    { id: 24, question: "If you are an ICT entrepreneur handling customer data and selling digital products, which combination of laws should you comply with for both security and legality?", options: { a: "Cybercrime Prevention Act + Data Privacy Act + Intellectual Property Code + E-Commerce Act", b: "Only Cybercrime Prevention Act", c: "Only E-Commerce Act", d: "Only Data Privacy Act" }, correctAnswer: "a" },
    { id: 25, question: "Which device is used to convert digital signals into a form that can be transmitted over the internet?", options: { a: "Printer", b: "Scanner", c: "Modem", d: "Webcam" }, correctAnswer: "c" },
    { id: 26, question: "Which ICT equipment is primarily used for capturing video during online meetings?", options: { a: "Mouse", b: "Webcam", c: "Projector", d: "Router" }, correctAnswer: "b" },
    { id: 27, question: "Which of the following are examples of input devices?", options: { a: "Keyboard, mouse, scanner", b: "Monitor, printer, speakers", c: "Hard drive, SSD, flash drive", d: "Modem, router, switch" }, correctAnswer: "a" },
    { id: 28, question: "Which group lists only networking equipment?", options: { a: "Router, switch, hub", b: "Keyboard, monitor, mouse", c: "Projector, speaker, webcam", d: "CPU, SSD, RAM" }, correctAnswer: "a" },
    { id: 29, question: "Why is a UPS (Uninterruptible Power Supply) important for ICT equipment?", options: { a: "It speeds up internet connection", b: "It prevents data loss during sudden power interruptions", c: "It cools down the CPU", d: "It increases computer processing speed" }, correctAnswer: "b" },
    { id: 30, question: "How are a router and a switch different in an ICT setup?", options: { a: "A router connects multiple networks, while a switch connects devices within the same network", b: "A router only connects computers to printers, while a switch connects to the internet", c: "A router stores data, while a switch processes data", d: "A router is an input device, while a switch is an output device" }, correctAnswer: "a" },
    { id: 31, question: "You are setting up an ICT laboratory. Which combination of tools and equipment would you prioritize for both teaching and practical computer use?", options: { a: "Desktop computers, projector, router, UPS", b: "Typewriter, whiteboard, filing cabinet, stapler", c: "Laptop, modem, coffee maker, speakers", d: "Mobile phone, scissors, printer, chalkboard" }, correctAnswer: "a" },
    { id: 32, question: "A school plans to offer an online course. Aside from computers, which additional ICT equipment is essential for high-quality live teaching?", options: { a: "Projector and marker pen", b: "Webcam, headset with microphone, stable router", c: "Filing cabinet and stapler", d: "Scanner and paper cutter" }, correctAnswer: "b" },
    { id: 33, question: "Which software is primarily used for creating and editing text documents?", options: { a: "Microsoft Word", b: "Adobe Photoshop", c: "AutoCAD", d: "VLC Media Player" }, correctAnswer: "a" },
    { id: 34, question: "Which type of software is Adobe Photoshop?", options: { a: "Spreadsheet software", b: "Database management software", c: "Image editing software", d: "Web browser" }, correctAnswer: "c" },
    { id: 35, question: "Which of the following are examples of presentation software?", options: { a: "Microsoft PowerPoint, Google Slides, Canva", b: "Adobe Illustrator, CorelDRAW, Paint", c: "Mozilla Firefox, Google Chrome, Safari", d: "Microsoft Excel, Google Sheets, LibreOffice Calc" }, correctAnswer: "a" },
    { id: 36, question: "Which set of software is best suited for video editing tasks?", options: { a: "Adobe Premiere Pro, Final Cut Pro, Filmora", b: "Microsoft Word, Pages, Notepad", c: "VLC, Windows Media Player, Spotify", d: "Photoshop, Lightroom, GIMP" }, correctAnswer: "a" },
    { id: 37, question: "Why is it important to choose the right software for a specific task?", options: { a: "It makes the project look fancier", b: "It saves time, ensures efficiency, and produces quality output", c: "It makes the computer run slower", d: "It allows more games to be installed" }, correctAnswer: "b" },
    { id: 38, question: "If you need to analyze numerical data and create graphs, which software is most appropriate?", options: { a: "Microsoft PowerPoint", b: "Google Sheets", c: "Adobe Illustrator", d: "Zoom" }, correctAnswer: "b" },
    { id: 39, question: "Which software is commonly used for vector-based graphic design?", options: { a: "Adobe Illustrator", b: "Adobe Photoshop", c: "Canva", d: "Microsoft Word" }, correctAnswer: "a" },
    { id: 40, question: "What is the main purpose of graphic design tools?", options: { a: "To play video games", b: "To create, edit, and enhance visual content", c: "To browse websites", d: "To store files and folders" }, correctAnswer: "b" },
    { id: 41, question: "Which of the following are examples of raster-based graphic design tools?", options: { a: "Adobe Photoshop, GIMP, Corel PHOTO-PAINT", b: "Adobe Illustrator, CorelDRAW, Inkscape", c: "Canva, Google Docs, MS Paint", d: "VLC Media Player, Audacity, Zoom" }, correctAnswer: "a" },
    { id: 42, question: "Which features are commonly found in most professional graphic design software?", options: { a: "Layer management, color correction, typography tools", b: "Antivirus protection, encryption, file compression", c: "Social media scheduling, analytics, reporting", d: "Data entry forms, spreadsheets, charts" }, correctAnswer: "a" },
    { id: 43, question: "Why is choosing the right file format important in graphic production?", options: { a: "It changes the color of the design", b: "It affects quality, compatibility, and file size", c: "It prevents computer viruses", d: "It makes the design more colorful" }, correctAnswer: "b" },
    { id: 44, "question": "A designer wants to create a logo that must be scaled without losing quality. Which type of graphic should they use?", options: { a: "Raster graphics (JPEG, PNG)", b: "Vector graphics (SVG, AI)", c: "Animated GIF", d: "Video file (MP4)" }, correctAnswer: "b" },
    { id: 45, "question": "A school organization wants a poster for an event that will be printed and shared online. Which combination of tools and export formats would be most appropriate?", options: { a: "Adobe Photoshop for editing, save as PNG for web, PDF for print", b: "Microsoft Word for design, save as DOCX", c: "Canva for design, save only as JPEG", d: "Notepad for design, save as TXT" }, correctAnswer: "a" },
    { id: 46, "question": "You are tasked to create social media graphics for a marketing campaign. How would you ensure consistent branding across all platforms?", options: { a: "Use a style guide with defined fonts, colors, and layouts in all designs", b: "Use random fonts and colors for variety", c: "Create each graphic without templates", d: "Change the logo placement in every post" }, correctAnswer: "a" },
    { id: 47, "question": "Which software is widely used for professional video editing?", options: { a: "Microsoft PowerPoint", b: "Adobe Premiere Pro", c: "Canva", d: "Google Docs" }, correctAnswer: "b" },
    { id: 48, "question": "What is the primary purpose of video editing?", options: { a: "To capture raw footage", b: "To arrange, enhance, and combine multimedia elements into a cohesive final product", c: "To store large files", d: "To browse the internet" }, correctAnswer: "b" },
    { id: 49, "question": "Which of the following are common multimedia elements in video editing?", options: { a: "Text, images, audio, and video clips", b: "Emails, spreadsheets, and forms", c: "Antivirus software, browsers, and PDF files", d: "Routers, cables, and switches" }, correctAnswer: "a" },
    { id: 50, "question": "Why is it important to match audio with video during editing?", options: { a: "It makes the file size smaller", b: "It creates a smooth and immersive viewing experience", c: "It speeds up the rendering process", d: "It reduces the number of transitions needed" }, correctAnswer: "b" },
  ],
};

const sectionsBySubject: { [key: string]: string[] } = {
  "ENGLISH 9": ["GRADE 9 EARTH", "GRADE 9 MERCURY", "GRADE 9 VENUS"],
  "TLE 8": ["GRADE 8 EMERALD", "GRADE 8 DIAMOND"],
  "TLE 9": ["GRADE 9 EARTH", "GRADE 9 MERCURY", "GRADE 9 VENUS"],
  "TLE 10": ["GRADE 10 MOLAVE", "GRADE 10 NARRA"],
};

interface StudentResult {
    id: number;
    studentName: string;
    gradeAndSection: string;
    score: number;
    answers: { [key: number]: string } | string; // Can be object or string from sheets
    timestamp: string;
    subject: string;
}

type ResultItemCardProps = {
    result: StudentResult;
    expandedResultId: number | null;
    setExpandedResultId: (id: number | null) => void;
    handleDeleteResult: (id: number) => void;
    deletingResultId: number | null;
};

const ResultItemCard = ({ result, expandedResultId, setExpandedResultId, handleDeleteResult, deletingResultId }: ResultItemCardProps) => {
    const questionsForSubject = allQuestions[result.subject as keyof typeof allQuestions] || [];
    const parsedAnswers = typeof result.answers === 'string' ? JSON.parse(result.answers) : result.answers;


    return (
        <div className="result-item-card">
            <div className="result-summary">
                <div>
                    <p className="result-student-name">{result.studentName}</p>
                    <p className="result-subject">{result.subject}</p>
                    <p className="result-student-section">{result.gradeAndSection}</p>
                    <p className="result-timestamp">{new Date(result.timestamp).toLocaleString()}</p>
                </div>
                <div className="result-score-container">
                    <p className="result-score">{result.score} / {questionsForSubject.length || '?'}</p>
                    <div className="result-item-actions">
                        <button onClick={() => setExpandedResultId(expandedResultId === result.id ? null : result.id)} className="details-btn" disabled={deletingResultId === result.id}>
                            {expandedResultId === result.id ? 'Hide Details' : 'View Details'}
                        </button>
                        <button onClick={() => handleDeleteResult(result.id)} className="delete-btn" disabled={deletingResultId === result.id}>
                            {deletingResultId === result.id ? 'Deleting...' : 'Delete'}
                        </button>
                    </div>
                </div>
            </div>
            {expandedResultId === result.id && (
                <div className="result-details">
                    <h4>Exam Breakdown:</h4>
                    {questionsForSubject.map((q, index) => {
                        const studentAnswerKey = parsedAnswers[q.id];
                        const studentAnswerText = studentAnswerKey ? q.options[studentAnswerKey as keyof typeof q.options] : "No answer";
                        const isCorrect = studentAnswerKey === q.correctAnswer;

                        return (
                            <div key={q.id} className="detailed-answer-item">
                                <p><strong>{index + 1}. {q.question}</strong></p>
                                <p className={`student-answer ${isCorrect ? 'correct' : 'incorrect'}`}>
                                    Your Answer: {studentAnswerText} {studentAnswerKey && `(${studentAnswerKey.toUpperCase()})`}
                                </p>
                                {!isCorrect && (
                                    <p className="correct-answer-detail">
                                        Correct Answer: {q.options[q.correctAnswer as keyof typeof q.options]} ({q.correctAnswer.toUpperCase()})
                                    </p>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

type AppProps = {};
type Question = { id: number; question: string; options: { [key: string]: string }; correctAnswer: string };
type AllQuestionsType = { [key: string]: Question[] };
type ExamProps = {
    questions: Question[];
    currentQuestionIndex: number;
    selectedAnswers: { [key: number]: string };
    handleAnswerSelect: (questionId: number, answer: string) => void;
    handleNextQuestion: () => void;
    handlePrevQuestion: () => void;
    handleSubmit: () => void;
    isSubmitting: boolean;
    submitError: string;
};
type TeacherViewProps = {
    studentResults: StudentResult[];
    allQuestions: AllQuestionsType;
    handleTeacherLogout: () => void;
    handleDeleteResult: (id: number) => void;
    deletingResultId: number | null;
    isLoadingResults: boolean;
    fetchError: string;
    handleExportToPDF: (subject?: string) => void;
};
type ResultsDisplayProps = {
    results: StudentResult[];
    subject?: string;
    expandedResultId: number | null;
    setExpandedResultId: (id: number | null) => void;
    handleDeleteResult: (id: number) => void;
    deletingResultId: number | null;
};

type SubjectDetailViewProps = {
    subject: string;
    studentResults: StudentResult[];
    allQuestions: AllQuestionsType;
    expandedResultId: number | null;
    setExpandedResultId: (id: number | null) => void;
    handleDeleteResult: (id: number) => void;
    deletingResultId: number | null;
    isLoadingResults: boolean;
    fetchError: string;
    handleExportToPDF: (subject?: string) => void;
};

const App: React.FC<AppProps> = () => {
  // Global state
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const questions = selectedSubject ? allQuestions[selectedSubject as keyof typeof allQuestions] : [];

  // Student state
  const [studentName, setStudentName] = useState('');
  const [gradeAndSection, setGradeAndSection] = useState('');
  const [isExamStarted, setIsExamStarted] = useState(false);
  const [rulesAcknowledged, setRulesAcknowledged] = useState(false);
  const [error, setError] = useState('');
  const [isStartingExam, setIsStartingExam] = useState(false);
  
  // Exam state
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: string }>({});
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Teacher state
  const [isTeacherLogin, setIsTeacherLogin] = useState(false);
  const [isTeacherLoggedIn, setIsTeacherLoggedIn] = useState(false);
  const [teacherPassword, setTeacherPassword] = useState('');
  const [teacherError, setTeacherError] = useState('');
  const [studentResults, setStudentResults] = useState<StudentResult[]>([]);
  const [teacherViewTab, setTeacherViewTab] = useState('overview');
  const [subjectDetailTab, setSubjectDetailTab] = useState('results');
  const [expandedResultId, setExpandedResultId] = useState<number | null>(null);
  const [isLoadingResults, setIsLoadingResults] = useState(false);
  const [fetchError, setFetchError] = useState('');
  const [deletingResultId, setDeletingResultId] = useState<number | null>(null);

  // Effect for initial data load for teacher
  useEffect(() => {
    if (isTeacherLoggedIn) {
      const fetchResults = async () => {
        setIsLoadingResults(true);
        setFetchError('');
        try {
          const response = await fetch(`${GOOGLE_SHEET_WEB_APP_URL}?_=${Date.now()}`);
          if (response.ok) {
            const jsonResponse = await response.json();
            let results = jsonResponse.data || [];
            
            // The 'answers' column from Google Sheets is a JSON string, so we parse it.
            results = results.map((result: StudentResult) => ({
                ...result,
                answers: typeof result.answers === 'string' ? JSON.parse(result.answers) : (result.answers || {})
            }));
            setStudentResults(results);
          } else {
            throw new Error(`Failed to fetch results. Status: ${response.status}`);
          }
        } catch (error) {
          setFetchError('Could not load student results. Please try again.');
          console.error(error);
        } finally {
          setIsLoadingResults(false);
        }
      };

      fetchResults();
    }
  }, [isTeacherLoggedIn]);

  // Effect for background polling
  useEffect(() => {
    if (!isTeacherLoggedIn || deletingResultId !== null) {
      return;
    }

    const fetchResults = async () => {
      try {
        const response = await fetch(`${GOOGLE_SHEET_WEB_APP_URL}?_=${Date.now()}`);
        if (response.ok) {
          const jsonResponse = await response.json();
          let results = jsonResponse.data || [];
          results = results.map((result: StudentResult) => ({
             ...result,
             answers: typeof result.answers === 'string' ? JSON.parse(result.answers) : (result.answers || {})
         }));
          setStudentResults(results);
        }
      } catch (error) {
        console.error("Polling failed:", error);
      }
    };

    const intervalId = setInterval(fetchResults, 5000);

    return () => clearInterval(intervalId);
  }, [isTeacherLoggedIn, deletingResultId]);

  useEffect(() => {
    setSubjectDetailTab('results');
  }, [teacherViewTab]);

  useEffect(() => {
    setGradeAndSection('');
  }, [selectedSubject]);


  const handleStartExam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !gradeAndSection.trim()) {
      setError('Please fill out all fields.');
      return;
    }
    if (!rulesAcknowledged) {
        setError('Please acknowledge the rules to start the exam.');
        return;
    }
    
    setIsStartingExam(true);
    setError('');

    try {
        const response = await fetch(`${GOOGLE_SHEET_WEB_APP_URL}?_=${Date.now()}`);
        let existingResults: StudentResult[] = [];

        if (response.ok) {
            const jsonResponse = await response.json();
            existingResults = jsonResponse.data || [];
        } else {
            throw new Error(`Failed to check for existing students. Status: ${response.status}`);
        }

        const nameExists = existingResults.some(
            result => result.studentName.trim().toUpperCase() === studentName.trim().toUpperCase() && result.subject === selectedSubject
        );

        if (nameExists) {
            setError('This name has already been used to take this exam.');
        } else {
            setIsExamStarted(true);
        }

    } catch (error) {
        console.error("Error checking student name:", error);
        setError('Could not verify student name. Please try again.');
    } finally {
        setIsStartingExam(false);
    }
  };

  const handleAnswerSelect = (questionId: number, answer: string) => {
    setSelectedAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };
  
  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError('');

    let calculatedScore = 0;
    questions.forEach(question => {
        if (selectedAnswers[question.id] === question.correctAnswer) {
            calculatedScore++;
        }
    });
    setScore(calculatedScore);

    const newResult = {
        id: Date.now(),
        studentName,
        gradeAndSection,
        score: calculatedScore,
        answers: selectedAnswers,
        timestamp: new Date().toISOString(),
        subject: selectedSubject!,
    };

    try {
        const response = await fetch(GOOGLE_SHEET_WEB_APP_URL, {
            method: 'POST',
            body: JSON.stringify({
                action: 'submit',
                data: newResult
            }),
        });

        if (!response.ok) {
            const errorBody = await response.text();
            throw new Error(`Failed to submit results. Status: ${response.status}, Body: ${errorBody}`);
        }
        
        const responseData = await response.json();
        if (responseData.status !== 'success') {
          throw new Error(responseData.message || 'The script returned an error.');
        }

        setShowResults(true);

    } catch (error) {
        console.error("Submission failed:", error);
        setSubmitError('There was an error submitting your exam. Please try again.');
    } finally {
        setIsSubmitting(false);
    }
  };

  const handleRestart = () => {
    setStudentName('');
    setGradeAndSection('');
    setIsExamStarted(false);
    setRulesAcknowledged(false);
    setError('');
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setShowResults(false);
    setScore(0);
    setSubmitError('');
    setIsStartingExam(false);
    setSelectedSubject(null);
  };

  const handleTeacherLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (teacherPassword === '2662') {
        setIsTeacherLoggedIn(true);
        setTeacherError('');
        setTeacherPassword('');
    } else {
        setTeacherError('Incorrect password.');
    }
  };

  const handleTeacherLogout = () => {
    setIsTeacherLoggedIn(false);
    setIsTeacherLogin(false);
    setSelectedSubject(null);
  };

  const handleDeleteResult = async (idToDelete: number) => {
      if (!window.confirm('Are you sure you want to delete this student\'s result? This action cannot be undone.')) {
          return;
      }

      setDeletingResultId(idToDelete);

      try {
          const response = await fetch(GOOGLE_SHEET_WEB_APP_URL, {
              method: 'POST',
              body: JSON.stringify({
                  action: 'delete',
                  id: idToDelete
              })
          });

          if (!response.ok) {
              const errorBody = await response.text();
              throw new Error(`Failed to delete result. Status: ${response.status}, Body: ${errorBody}`);
          }
          
          const responseData = await response.json();
          if (responseData.status !== 'success') {
            throw new Error(responseData.message || 'The script returned an error during deletion.');
          }

          setStudentResults(prevResults => prevResults.filter(result => result.id !== idToDelete));

      } catch (error) {
          console.error('Failed to delete result:', error);
          alert('Could not delete the result. Please try again.');
      } finally {
          setDeletingResultId(null);
      }
  };

  const handleExportToPDF = (subject?: string) => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ orientation: 'portrait' });

    const resultsToExport = subject
        ? studentResults.filter(r => r.subject === subject)
        : studentResults;

    if (resultsToExport.length === 0) {
        alert("No results to export.");
        return;
    }

    const title = subject ? `${subject} - Exam Results` : 'All Subjects - Exam Results';
    const fileName = subject ? `${subject.replace(/ /g, '_')}_Results.pdf` : 'All_Subject_Results.pdf';

    doc.setFontSize(18);
    doc.text(title, 14, 22);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30);

    const tableColumn = ["Student Name", "Section", "Score", "Date"];
    const tableRows: (string | number)[][] = [];

    const sortedResults = [...resultsToExport].sort((a, b) => a.studentName.localeCompare(b.studentName));

    sortedResults.forEach(result => {
        const questionsForSubject = allQuestions[result.subject as keyof typeof allQuestions] || [];
        const resultData = [
            result.studentName,
            result.gradeAndSection,
            `${result.score} / ${questionsForSubject.length}`,
            new Date(result.timestamp).toLocaleDateString(),
        ];
        tableRows.push(resultData);
    });

    (doc as any).autoTable({
        head: [tableColumn],
        body: tableRows,
        startY: 35,
        theme: 'striped',
        headStyles: { fillColor: [58, 134, 255] }
    });

    doc.save(fileName);
  };

  const renderSubjectSelection = () => (
    <div className="login-card">
      <div className="main-header">
        <h1>WELCOME TO GUINSILIBAN NATIONAL HIGH SCHOOL ONLINE EXAMINATION</h1>
        <p className="sub-note">NOTE: This is exclusive to Cloyd Mark M Cabusog Subjects Only.</p>
      </div>
      <img src="https://i.imgur.com/BCrtgB0.png" alt="School Logo" className="logo" />
      <header>
        <h1>Select Your Subject</h1>
      </header>
      <div className="subject-buttons-container">
        {Object.keys(allQuestions).map(subject => (
          <button key={subject} onClick={() => setSelectedSubject(subject)} className="subject-btn">
            {subject}
          </button>
        ))}
      </div>
       <button onClick={() => setIsTeacherLogin(true)} className="secondary-btn teacher-login-btn">
        Log In as Teacher
      </button>
    </div>
  );


  const renderStudentLogin = () => {
    const availableSections = selectedSubject ? sectionsBySubject[selectedSubject as keyof typeof sectionsBySubject] || [] : [];
    return (
        <div className="login-card">
        <img src="https://i.imgur.com/BCrtgB0.png" alt="School Logo" className="logo" />
        <header>
            <h1>{selectedSubject}</h1>
            <h2>FIRST QUARTER EXAMINATION</h2>
        </header>
        <form onSubmit={handleStartExam}>
            <div className="input-group">
            <label htmlFor="studentName">Student's Name</label>
            <input id="studentName" type="text" value={studentName} onChange={(e) => setStudentName(e.target.value.toUpperCase())} placeholder="e.g., JUAN DELA CRUZ" aria-label="Student's Name" required />
            </div>
            <div className="input-group">
                <label htmlFor="gradeAndSection">Grade and Section</label>
                <select 
                    id="gradeAndSection"
                    value={gradeAndSection}
                    onChange={(e) => setGradeAndSection(e.target.value)}
                    aria-label="Grade and Section" required
                >
                    <option value="" disabled>SELECT YOUR SECTION</option>
                    {availableSections.map(section => (
                        <option key={section} value={section}>{section}</option>
                    ))}
                </select>
            </div>
            <div className="rules-group">
            <input id="rulesCheckbox" type="checkbox" checked={rulesAcknowledged} onChange={(e) => setRulesAcknowledged(e.target.checked)} aria-labelledby="rulesLabel" />
            <label htmlFor="rulesCheckbox" id="rulesLabel">Read the questions carefully and select the letter of your answer. YOU CAN ONLY ANSWER ONCE USING YOUR NAME.</label>
            </div>
            {error && <p className="error-message">{error}</p>}
            <button type="submit" className="start-btn" disabled={isStartingExam}>
                {isStartingExam ? 'Verifying...' : 'Start Exam'}
            </button>
        </form>
        <button onClick={() => setSelectedSubject(null)} className="secondary-btn">
            Back to Subject Selection
        </button>
        </div>
    );
  };

  const renderTeacherLogin = () => (
    <div className="login-card">
        <img src="https://i.imgur.com/BCrtgB0.png" alt="School Logo" className="logo" />
        <header>
            <h1>Teacher Login</h1>
        </header>
        <form onSubmit={handleTeacherLogin}>
            <div className="input-group">
                <label htmlFor="teacherPassword">Password</label>
                <input 
                    id="teacherPassword" 
                    type="password" 
                    value={teacherPassword} 
                    onChange={(e) => setTeacherPassword(e.target.value)} 
                    aria-label="Teacher Password" 
                    required 
                />
            </div>
            {teacherError && <p className="error-message">{teacherError}</p>}
            <button type="submit" className="start-btn">Log In</button>
        </form>
        <button onClick={() => { setIsTeacherLogin(false); setTeacherError(''); setSelectedSubject(null); }} className="secondary-btn">
            Back to Subject Selection
        </button>
    </div>
  );

  const renderTeacherView = () => (
    <div className="teacher-view">
        <div className="teacher-header">
             <h2>Teacher Dashboard</h2>
             <div className="teacher-actions">
                <button onClick={handleTeacherLogout} className="logout-btn">Logout</button>
             </div>
        </div>
        <div className="teacher-tabs">
            <button
                className={`tab-btn ${teacherViewTab === 'overview' ? 'active' : ''}`}
                onClick={() => setTeacherViewTab('overview')}
            >
                Overview (All Results)
            </button>
            {Object.keys(allQuestions).map(subject => (
                <button
                    key={subject}
                    className={`tab-btn ${teacherViewTab === subject ? 'active' : ''}`}
                    onClick={() => setTeacherViewTab(subject)}
                >
                    {subject}
                </button>
            ))}
        </div>
        <div className="teacher-content">
            {teacherViewTab === 'overview'
                ? renderTeacherAllResults()
                : renderSubjectDetailView(teacherViewTab)
            }
        </div>
    </div>
  );

  const renderSubjectDetailView = (subject: string) => {
    const subjectResults = studentResults
        .filter(r => r.subject === subject)
        .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    
    const subjectQuestions = allQuestions[subject as keyof typeof allQuestions] || [];

    return (
        <div className="subject-detail-view">
            <div className="subject-detail-tabs">
                <button 
                    className={`sub-tab-btn ${subjectDetailTab === 'results' ? 'active' : ''}`}
                    onClick={() => setSubjectDetailTab('results')}
                >
                    Results ({subjectResults.length})
                </button>
                <button
                    className={`sub-tab-btn ${subjectDetailTab === 'questions' ? 'active' : ''}`}
                    onClick={() => setSubjectDetailTab('questions')}
                >
                    Questions & Answers
                </button>
            </div>
            <div className="subject-detail-content">
                {subjectDetailTab === 'results' ? (
                  <>
                    <div className="results-header">
                      <h3>Results for {subject}</h3>
                      <button
                        onClick={() => handleExportToPDF(subject)}
                        className="export-btn"
                        disabled={subjectResults.length === 0}
                      >
                        Export to PDF
                      </button>
                    </div>
                    {isLoadingResults && subjectResults.length === 0 ? (
                        <div className="loader-container"><div className="loader"></div></div>
                    ) : fetchError ? (
                        <p className="error-message">{fetchError}</p>
                    ) : subjectResults.length === 0 ? (
                        <p className="no-results">No students have taken the exam for {subject} yet.</p>
                    ) : (
                        <div className="results-list">
                            {subjectResults.map(result => (
                                <ResultItemCard
                                    key={result.id}
                                    result={result}
                                    expandedResultId={expandedResultId}
                                    setExpandedResultId={setExpandedResultId}
                                    handleDeleteResult={handleDeleteResult}
                                    deletingResultId={deletingResultId}
                                />
                            ))}
                        </div>
                    )}
                  </>
                ) : (
                    <div className="qa-list">
                        <div className="subject-qa-group">
                            <h3 className="subject-header">{subject}</h3>
                            {subjectQuestions.map((q, index) => (
                                <div key={q.id} className="qa-item">
                                    <p><strong>{index + 1}. {q.question}</strong></p>
                                    <p className="correct-answer">
                                        Answer: {q.options[q.correctAnswer as keyof typeof q.options]} ({q.correctAnswer.toUpperCase()})
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
  };
  
  const renderTeacherAllResults = () => {
    if (isLoadingResults && studentResults.length === 0) {
        return <div className="loader-container"><div className="loader"></div></div>;
    }
    if (fetchError) {
        return <p className="error-message">{fetchError}</p>;
    }
    
    const sortedResults = [...studentResults].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    return (
        <>
            <div className="results-header">
                <h3>All Results ({sortedResults.length})</h3>
                <button
                    onClick={() => handleExportToPDF()}
                    className="export-btn"
                    disabled={sortedResults.length === 0}
                >
                    Export to PDF
                </button>
            </div>
            {sortedResults.length === 0 ? (
                 <p className="no-results">No students have taken the exam yet.</p>
            ) : (
                <div className="results-list">
                    {sortedResults.map(result => (
                        <ResultItemCard
                            key={result.id}
                            result={result}
                            expandedResultId={expandedResultId}
                            setExpandedResultId={setExpandedResultId}
                            handleDeleteResult={handleDeleteResult}
                            deletingResultId={deletingResultId}
                        />
                    ))}
                </div>
            )}
        </>
    );
  };


  const renderExam = () => {
    const currentQuestion = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

    return (
      <div className="exam-card">
        <div className="progress-bar-container">
            <div className="progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="exam-header">
            <h2>Question {currentQuestionIndex + 1} of {questions.length}</h2>
            <p className="question-text">{currentQuestion.question}</p>
        </div>
        <div className="options-container">
            {Object.entries(currentQuestion.options).map(([key, value]) => (
                <div key={key} className="option-item">
                    <input 
                        type="radio" 
                        id={`q${currentQuestion.id}-option-${key}`} 
                        name={`q${currentQuestion.id}`} 
                        value={key} 
                        onChange={() => handleAnswerSelect(currentQuestion.id, key)}
                        checked={selectedAnswers[currentQuestion.id] === key}
                        className="radio-input"
                    />
                    <label htmlFor={`q${currentQuestion.id}-option-${key}`} className="option-label">
                        <span className="option-key">{key.toUpperCase()}</span>
                        <span className="option-value">{value}</span>
                    </label>
                </div>
            ))}
        </div>
        {submitError && <p className="error-message submit-error">{submitError}</p>}
        <div className="navigation-buttons">
            <button onClick={handlePrevQuestion} disabled={currentQuestionIndex === 0 || isSubmitting}>Previous</button>
            {currentQuestionIndex < questions.length - 1 ? (
                <button onClick={handleNextQuestion} disabled={isSubmitting || !selectedAnswers[currentQuestion.id]}>Next</button>
            ) : (
                <button onClick={handleSubmit} className="submit-btn" disabled={isSubmitting || !selectedAnswers[currentQuestion.id]}>
                    {isSubmitting ? 'Submitting...' : 'Submit Exam'}
                </button>
            )}
        </div>
      </div>
    );
  };
  
  const renderResults = () => (
    <div className="results-card">
        <h2>Exam Results</h2>
        <p className="student-info">{studentName} - {gradeAndSection}</p>
        <p className="subject-info">{selectedSubject}</p>
        <h3>You Scored</h3>
        <p className="score">{score} / {questions.length}</p>
        <p className="submission-success">Your score has been submitted successfully!</p>
        <button onClick={handleRestart} className="start-btn">Back to Main Page</button>
    </div>
  );

  const renderApp = () => {
    if (isTeacherLoggedIn) return renderTeacherView();
    if (isTeacherLogin) return renderTeacherLogin();
    if (!selectedSubject) return renderSubjectSelection();
    if (showResults) return renderResults();
    if (isExamStarted) return renderExam();
    return renderStudentLogin();
  }

  return (
    <div className="container">
      {renderApp()}
    </div>
  );
};

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(<App />);