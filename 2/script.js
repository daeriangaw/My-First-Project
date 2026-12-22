/* =====================================
   1. PAGE NAVIGATION
===================================== */

const pages = document.querySelectorAll(".page");

function goToPage(pageId) {
    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    const targetPage = document.getElementById(pageId);

    if (targetPage) {
        targetPage.classList.add("active");
    }

    if (pageId === "final") {
        createConfetti();
    }

    if (pageId === "letter") {
        showEnvelopeList();
    }
}

document.querySelectorAll("[data-page]").forEach(function(button) {
    button.addEventListener("click", function() {
        const pageId = button.dataset.page;
        goToPage(pageId);
    });
});


/* =====================================
   2. BACKGROUND MUSIC
===================================== */

const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");

let musicPlaying = false;

if (musicToggle && bgMusic) {
    musicToggle.addEventListener("click", function() {
        if (musicPlaying) {
            bgMusic.pause();
            musicToggle.textContent = "♫";
            musicPlaying = false;
        } else {
            bgMusic.play().then(function() {
                musicToggle.textContent = "♫ On";
                musicPlaying = true;
            }).catch(function(error) {
                console.log("Music could not play:", error);
            });
        }
    });
}


/* =====================================
   3. FLOATING HEARTS
===================================== */

const heartContainer = document.getElementById("heartContainer");

function createHeart() {
    if (!heartContainer) return;

    const heart = document.createElement("div");

    heart.className = "floating-heart";

    const hearts = ["💗", "💕", "💖", "💘", "❤️", "🌸"];

    heart.textContent = hearts[
        Math.floor(Math.random() * hearts.length)
    ];

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    heart.style.animationDuration =
        Math.random() * 4 + 5 + "s";

    heartContainer.appendChild(heart);

    setTimeout(function() {
        heart.remove();
    }, 9000);
}

setInterval(createHeart, 700);


/* =====================================
   4. PHOTO GALLERY
===================================== */

const galleryImages = document.querySelectorAll(".gallery-grid img");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

galleryImages.forEach(function(image) {
    image.addEventListener("click", function() {
        if (!lightbox || !lightboxImage) return;

        lightboxImage.src = image.src;
        lightbox.classList.add("show");
    });
});

function hideLightbox() {
    if (!lightbox) return;

    lightbox.classList.remove("show");
}

if (closeLightbox) {
    closeLightbox.addEventListener("click", hideLightbox);
}

if (lightbox) {
    lightbox.addEventListener("click", function(event) {
        if (event.target === lightbox) {
            hideLightbox();
        }
    });
}


/* =====================================
   5. SPECIAL LETTER CONTENT
===================================== */

const letters = [

    {
        title: "Open When You Miss Me 💗",

        paragraphs: [
            "If you’re reading this, I guess you’re missing me right now. I wish I could be there with you, hold your hands, give you the warmest hug, and remind you that you're not alone.",
            "I know I cannot always be beside you whenever you need me, but I hope you never feel that you’re alone, and please remember that distance doesn’t change how much I care about you. I hope you can feel my love and care even through this little letter.",
            "I pray that God watches over you, protects you, and keeps your heart safe wherever you are. May He guide our paths according to His perfect plans and timing.",
            "One more thing…",
            "You are more beautiful than you think, more precious than you realize, and more loved than you know.",
            "If I could make one wish right now, it would be to appear beside you for just a moment and tell you that everything is going to be okay.",
            "You can text me, call me and share reel in TikTok anytime. I always have time for you and I'll always be happy to hear from you. I'm always here whenever you need someone to talk to, someone to listen. I always want to make time for you.",
            "Don’t worry, you have me in every second. And if you ever wonder whether someone is wishing you well, remember that I’m always praying for God’s beautiful blessings upon your life. Remember that you're always special to me. I miss you so much, more than words can explain.💗"
        ]
    },

    {
        title: "Open When You're Sad 🌻",

        paragraphs: [
            "Hey, my precious girl. ❤️",
            " I'm sorry if today hasn't been a good day for you. It’s okay not to be okay sometimes.",
            "First of all, please don’t force yourself to be happy. You don’t always have to be strong, and you don’t have to pretend that everything is fine when it isn’t. You don’t have to pretend to smile when your heart feels heavy. It’s okay to cry, it’s okay to feel tired, and it’s okay to have days when you don’t feel like doing anything. Give yourself time and be kind to yourself.",
            "I want you to remember that one bad day doesn’t make your whole life bad. Whatever you’re going through right now, please don’t lose hope. Better days will come, and this sadness won’t define you. ",
            "Little girl, please don’t be too hard on yourself. You’re already doing your best, even if you don’t always recognize it. Whenever your heart feels heavy, talk to God. You don’t need perfect words when you pray. God knows every tear you hide and every pain you cannot explain.",
            "you can always text me or call me whenever you need to. You never have to worry about bothering me. I’ll always make time to listen to you, even if you don’t know how to explain what you’re feeling.",
            "💔But, if you're sad because of my mistakes...💔",
            "First of all, I’m truly sorry. I don’t want to make excuses for my mistakes or expect you to forget everything just because I’ve said sorry.",
            "I know that sometimes my words, actions, or mistakes may have hurt you in ways I didn’t intend. But I also understand that not intending to hurt someone doesn’t make their pain any less real.",
            "I know I’m not a perfect person. I have things to learn, attitudes to improve, and mistakes to correct. But I genuinely want to become a better person, not only for myself but also in the way I treat the people I love.",
            "Little girl, please remember that you don’t have to hide your sadness from me. You can tell me when you’re hurt, disappointed, or upset. I want to listen, even when the truth is difficult for me to hear.",
            "I’m sorry for the moments when I made your heart heavy instead of making you feel loved. I cannot promise that I’ll never make mistakes, but I can promise to keep learning, taking responsibility, and making sincere efforts to do better.",
            "May God guide both of us to become more patient, understanding, and loving.",
            "I hope tomorrow brings you a little more peace, happiness, and reasons to smile. May God comfort your heart and give you peace. "
        ]
    },

    {
        title: "Open When You Can't Sleep 🌙",

        paragraphs: [
            "Hey, my little girl! ❤️, I hope you're doing okay.",
            "I know sometimes your mind gets too busy, and even when your body is tired, your thoughts just won’t let you rest. But tonight, I want you to put everything aside for a while. You don’t have to figure everything out tonight. You don’t need to find answers to every question, solve every problem, or worry about what tomorrow might bring or today.",
            "For tonight, allow yourself to rest.",
            "Take a deep breath, relax your shoulders, and let yourself rest. You don't need to solve every problem tonight.",
            "Close your eyes and remember that tomorrow is another beautiful chance to begin again. God is still taking care of you, even when you’re sleeping. You don’t have to carry all your worries alone because you have a Heavenly Father who knows your heart better than anyone else.",
            "I pray that May God calm your thoughts, calms your heart, removes your worries, protect you throughout the night, and give you a peaceful sleep.",
            "And if you still can’t sleep, you can always text or call me. Don’t ever feel like you’re disturbing me. I’m always happy to hear from you, even if it’s just a random conversation in the middle of the night. I wish I could tell you a bedtime story or reading book, listen to your little talks, or simply stay on the phone until you fall asleep.",
            "Leave today’s worries in God’s hands. He is already in your tomorrow.",
            "Good night, Sleep well, my precious girl. May God’s angels watch over you, and may His love surround you throughout the night. I hope you wake up with a lighter heart.❤️"
        ]
    },

    {
        title: "Open When You Need Motivation ⭐",

        paragraphs: [
            "Hey, my talented girl! ❤️",
            "First of all, I want you to take a deep breath and remind yourself how far you’ve already come.",
            "I know you have so many dreams, goals, and responsibilities. Sometimes things might not go according to your plans. Sometimes you may feel exhausted, discouraged, or even question whether you’re good enough. But please don’t give up on yourself.",
            "You might not see your progress yet, but every little effort matters. You don’t need to achieve everything in one day. Take small steps, learn from your mistakes, and keep moving forward. Don't compare your journey with anyone else's.",
            "Remember that small progress is still progress. Even when you move slowly, you’re still moving forward. Whenever you feel like giving up, remember why you started. Think about the dreams you’ve always wanted to achieve and the person you’re working so hard to become.",
            "I want you to know that I’m genuinely proud of you. Not only because of what you achieve, but also because of the effort, patience, and determination you put into everything you do. God has a beautiful plan for your life. Trust His timing, but never stop working toward your dreams.",
            "And most importantly, never forget to put God at the center of your journey.",
            " I really want you to remember...",
            "You are more capable than you think, more intelligent than you sometimes believe, and more beautiful than you see in yourself. Please don’t let one failure make you question your abilities. Failure is not the opposite of success; it’s part of learning and growing.",
            "I hope you never stop learning, exploring, dreaming, and becoming a better version of yourself. I’ll celebrate your little achievements, be proud of your big accomplishments, and encourage you whenever things get difficult.",
            "You don’t need to prove your worth to anyone. Just keep growing into the person you want to become.",
            "Now, wipe away your worries, put on that beautiful smile, and take one more step toward your dreams. I believe in you. Keep going, my talented girl. You’ve got this! Keep going at your own pace. I'm proud of you for trying, even when things feel difficult.❤️"
        ]
    },

    {
        title: "Open When Things Aren’t Going Well Between You & Your Family 😊",

        paragraphs: [
            "Little Girl, I don’t know exactly what happened today, but I hope you won’t let the situation make you feel that you are not worthy of love and peace.💗",
            "I know family relationships aren’t always easy. Sometimes the people we love the most can unintentionally hurt us. Sometimes we want to explain our feelings, but we struggle to find the right words. And sometimes, all we really want is to be understood. You don’t have to carry the responsibility of making everyone happy. You don’t have to solve every family problem by yourself, either.",
            "Please remember that you’re allowed to have your own feelings and opinions. You’re allowed to feel hurt, and you’re allowed to need some space when things become overwhelming. Please don’t blame yourself for everything. Try to understand their perspectives, but don’t forget that your feelings and emotional well-being matter too.",
            " I may not know exactly what happens behind your closed doors, and I may not always have the perfect words to make everything better. I may not be able to solve everything for you, but I’m always willing to listen whenever you need someone to talk to.",
            "You can tell me everything, even if it’s messy, complicated, or difficult to explain. I’ll listen without judging you. You don’t have to pretend to be okay when you’re not.",
            "I pray that God brings peace into your home, softens every hurting heart, gives your family patience and understanding, and helps everyone communicate with love and respect.",
            "One more thing...",
            "No matter how difficult things become at home, please don’t let those difficult moments make you forget your worth.You are still a wonderful person. You are still worthy of love, kindness, respect, and peace.",
            "I pray that one day your home will feel like a place where your heart can rest, where everyone feels heard, and where love is expressed not only through words but also through actions.",
            "You don’t have to be strong every single day. Sometimes, it’s enough to breathe, pray, rest, and try again tomorrow.",
            "Take care of your heart. Don’t forget that you deserve peace too.May God bring understanding, patience, healing, and peace into your home.💗"
        ]
    },

    {
        title: "Open When You're Overthinking 🌷",

        paragraphs: [
            "Hey, my overthinker!💕",
            "I guess your mind is running a little too fast again, isn’t it? If you’re reading this, I want you to pause for a moment, take a deep breath, and give yourself a little break.",
            "I know sometimes you think about things too deeply. You replay conversations in your head, worry about things that haven’t happened yet, question your decisions, and try to find answers to every little uncertainty.",
            "I want you to remember something.....",
            "Not every thought is a fact. Not every possibility is a reality, and not every thought deserves your attention, and not every unanswered question needs an answer right now. You are allowed to enjoy the present without worrying about tomorrow.",
            "Please don’t allow your imagination to create pain that doesn’t exist yet. Don’t let tomorrow’s worries steal today’s happiness. And if something is bothering you, please don’t keep everything inside. Talk about it, express your feelings, or write your thoughts down. You don’t always have to figure everything out alone.",
            "I also want you to remember that you are doing better than you think. You don’t need to be perfect, and you don’t need to have your entire life figured out. Let go of the things you cannot control, focus on what you can change, and trust God with the rest.",
            "Whenever your mind feels overwhelmed, take a moment to pray. You don’t need complicated words. Just talk to God honestly. He already knows what’s happening inside your heart.",
            "And about us, sweetheart, please remember that you can always communicate with me. You don’t have to guess what I’m thinking or keep your questions inside. I’d rather have an honest conversation with you than let you suffer in silence. You can text me or call me whenever you need someone to listen. I’m always happy to make time for you.",
            "You deserve a peaceful mind and a happy heart. Please be gentle with yourself! 💕"
        ]
    },

    {
        title: "Open When You're Angry 🕊️",

        paragraphs: [
            "Hey, my little angry brid.",
            "I guess something has upset you today. It’s okay to be angry. It’s okay to feel disappointed, frustrated, or hurt. You don’t have to pretend that everything is fine when something is bothering you. Your feelings are valid, and you don’t have to pretend that everything is fine.",
            "But please, don’t let a temporary emotion make you say or do something that your heart might regret later. ou don’t have to respond immediately. You don’t have to explain yourself while you’re still upset, and you don’t have to win every argument to prove that you’re right. Take a moment. Breathe. Give yourself some space before responding.",
            "You don’t always have to win an argument. Sometimes protecting your peace is more important than proving a point. May God give you patience, wisdom, and a gentle heart even in difficult moments.",
            "Remember that being kind doesn’t mean allowing people to disrespect you. You can be gentle and still have boundaries. You can forgive someone and still acknowledge that what they did was wrong. I hope you learn to express your anger without hurting yourself or the people around you.",
            "And whenever your heart feels overwhelmed, take a moment to talk to God. Ask Him to give you patience when you feel frustrated, wisdom when you don’t know what to say, and strength when situations become difficult.",
            "And sweetheart, if something is making you angry, you can always talk to me. You don’t have to hide your feelings or pretend to be okay around me.I’ll listen, even when you’re upset. I’ll try to understand, even when your feelings are difficult to explain.",
            "But if you angry because of me...💔",
            "If you’re reading this because of something I said or did, I want you to know that I’m genuinely sorry for making you upset.I know I am not a perfect person. Sometimes I make mistakes, say things without thinking carefully, or fail to understand your feelings the way I should.",
            "I don’t want to dismiss your anger, make excuses for my actions, or turn the situation into an argument about who’s right or wrong. You have every right to express how you feel, especially when something I’ve done has hurt you. I want to understand what made you upset, not simply wait for you to calm down and pretend nothing happened.",
            "If you need some time and space, I’ll respect that. You don’t have to force yourself to talk before you’re ready. But when you’re ready, I hope we can communicate honestly, listen to each other, and understand each other’s perspectives. I don’t want my apologies to become just words that I repeat whenever I make a mistake. I want my actions to show that I’m learning and genuinely trying to become better. I know that loving someone also means learning how to treat their heart with care.",
            "I pray that God teaches me to be more patient, understanding, humble, and considerate. May He guide my words, correct my attitudes, and help me become someone who brings more peace than pain into your life.",
            "And sweetheart, please remember that you don’t have to hide your disappointment just to protect my feelings. I would rather hear your honest feelings than have you silently carry something that hurts you. I may not always get everything right, but I genuinely want to listen, understand, and make things better.",
            "One thing I want you to remember...",
            "I don’t expect you to forgive me immediately, and I don’t want you to ignore your feelings just because I love you. You deserve time, understanding, and sincere actions.I’m sorry for the moments when I made you feel otherwise. May God soften our hearts, guide our conversations, and teach us to treat each other with patience, honesty, and respect.",
            "I hope we can always choose understanding over pride and communication over silence.",
            "Take a deep breath, drink some water, and give yourself a moment of peace. I hope your heart feels lighter soon. Sending you a big hug!💕"
        ]
    },

    {
        title: "Open When You Feel Lonely 🌻",

        paragraphs: [
            "Hey, My little girl!❤️",
            "I wish I could be there right now, sit beside you, listen to all your stories, and make you smile even a little. But even if I cannot be physically there with you, I hope this little letter reminds you that you are not forgotten, and you never have to pretend to be okay when you’re feeling lonely.",
            "You don’t always have to be the strong one. You don’t always have to keep yourself busy or pretend that you don’t need anyone. It’s okay to miss someone. It’s okay to wish someone were beside you.",
            "You are a beautiful person with a kind heart, a thoughtful mind, and so much potential. I hope you never forget how special you are, even on the days when nobody reminds you. Please don’t measure your worth by how many people are around you or how often someone reaches out to you.",
            "Even in the quietest moments, God is with you. His love never leaves you. And whenever you need someone to listen, I hope you feel comfortable reaching out.",
            "Even when things feel quiet or difficult, there are people who care about you. You are important, and your feelings matter.",
            "You don’t have to face every difficult moment alone. May God fill your heart with His everlasting love and surround you with people who genuinely care about you. You can always text me or call me whenever you want. You don’t need a special reason to contact me. You don’t need to wait until something happens to talk to me.",
            "You can tell me about your day, share random thoughts, complain about little things, or simply stay on the phone without saying much. I’m specially making time for you because I genuinely want to.You never have to feel like you’re bothering me by wanting to talk.",
            "You are loved. You are precious. I hope life brings you genuine friendships, beautiful experiences, peaceful days, and people who make you feel appreciated. You matter. Always remember that. ❤️",
            "I hope you find comfort in the little things around you today. You deserve kindness, happiness, and peace.",
            "Read When You Feel Lonely Because of My Schedule....❤️",
            "I know there may be days when I’m occupied with my studies, responsibilities, or other things in my daily life. Sometimes I might not be able to reply as quickly as you wish, spend as much time talking to you, or be available whenever you need me.",
            "But please don’t mistake my busy moments for a lack of love or care. I wish I could manage my time perfectly and give you all the attention you deserve. Although I have responsibilities that I need to take care of, I also want to make sure that our connection doesn’t become something you have to keep waiting for.",
            "Please remember that you are not competing with my studies, work, or daily responsibilities. You're the most important person in my life. And whenever you miss me, you can always text or call me. I may not always be able to answer immediately, but I’ll do my best to get back to you and make time for us. I want us to communicate rather than silently feel disappointed or misunderstood.",
            "I’ll always wish for your happiness, even on the days when I cannot be right beside you. With love, patience, and prayers. ❤️"
        ]
    }

];


/* =====================================
   6. LETTER PAGE ELEMENTS
===================================== */

const closedLetter = document.getElementById("closedLetter");

const openLetter = document.getElementById("openLetter");

const letterTitle = document.getElementById("letterTitle");

const letterContent = document.getElementById("letterContent");

const backToEnvelopes = document.getElementById("backToEnvelopes");


/* =====================================
   7. SHOW ENVELOPE LIST
===================================== */

function showEnvelopeList() {

    if (!closedLetter || !openLetter) return;

    closedLetter.classList.remove("hidden");

    openLetter.classList.add("hidden");

}


/* =====================================
   8. OPEN SELECTED LETTER
===================================== */

function showSelectedLetter(index) {

    const selectedLetter = letters[index];

    if (!selectedLetter) return;

    if (!closedLetter || !openLetter) return;

    if (!letterTitle || !letterContent) return;

    letterTitle.textContent = selectedLetter.title;

    letterContent.innerHTML = "";

    selectedLetter.paragraphs.forEach(function(paragraph) {

        const p = document.createElement("p");

        p.textContent = paragraph;

        letterContent.appendChild(p);

    });

    closedLetter.classList.add("hidden");

    openLetter.classList.remove("hidden");

}


/* =====================================
   9. ENVELOPE BUTTON EVENTS
===================================== */

const envelopeButtons = document.querySelectorAll(".envelope-card");

envelopeButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const letterIndex = Number(button.dataset.letterIndex);

        showSelectedLetter(letterIndex);

    });

});


/* =====================================
   10. BACK TO ENVELOPE LIST
===================================== */

if (backToEnvelopes) {

    backToEnvelopes.addEventListener("click", function() {

        showEnvelopeList();

    });

}


/* =====================================
   11. BIRTHDAY CAKE
===================================== */

const birthdayCake = document.getElementById("birthdayCake");

const flame = document.getElementById("flame");

const cakeInstruction = document.getElementById("cakeInstruction");

const birthdayWish = document.getElementById("birthdayWish");

let candleBlown = false;


if (birthdayCake) {

    birthdayCake.addEventListener("click", function() {

        if (candleBlown) return;

        candleBlown = true;

        if (flame) {
            flame.classList.add("blown");
        }

        if (cakeInstruction) {
            cakeInstruction.textContent =
                "Your wish is on its way! ✨";
        }

        setTimeout(function() {

            if (birthdayWish) {
                birthdayWish.classList.remove("hidden");
            }

            createConfetti();

        }, 700);

    });

}


/* =====================================
   12. CONFETTI ANIMATION
===================================== */

function createConfetti() {

    const colors = [
        "#ff8fab",
        "#ffc2d1",
        "#ffb3c6",
        "#ffe066",
        "#cdb4db",
        "#a2d2ff"
    ];

    for (let i = 0; i < 70; i++) {

        const confetti = document.createElement("div");

        confetti.className = "confetti";

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDuration =
            Math.random() * 2 + 2 + "s";

        confetti.style.animationDelay =
            Math.random() * 1.5 + "s";

        document.body.appendChild(confetti);

        setTimeout(function() {

            confetti.remove();

        }, 5000);

    }

}


/* =====================================
   13. RESET CAKE WHEN REOPENING
===================================== */

function resetCake() {

    candleBlown = false;

    if (flame) {
        flame.classList.remove("blown");
    }

    if (birthdayWish) {
        birthdayWish.classList.add("hidden");
    }

    if (cakeInstruction) {
        cakeInstruction.textContent =
            "Tap the candle! ✨";
    }

}


/* =====================================
   14. PAGE RESET
===================================== */

const originalGoToPage = goToPage;

goToPage = function(pageId) {

    originalGoToPage(pageId);

    if (pageId === "cake") {
        resetCake();
    }

    if (pageId === "letter") {
        showEnvelopeList();
    }

};


/* =====================================
   15. KEYBOARD SHORTCUTS
===================================== */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        hideLightbox();

    }

});