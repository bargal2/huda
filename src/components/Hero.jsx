import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
    const { scrollY } = useScroll();
    
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    const scrollToNext = () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: 'smooth'
        });
    };

    // النص مقسم بأسطر واضحة
    const lines = [
        "Happy Pride y nor 3eny. 😍🌍",
        "انا م عارفه ابدأ منين عشان اول مره اتكلم كدا بس الف مليون مبروك  ي دودوووو ومبروك ي هيماا مبارك عليكو وعقبال كل مره مبسوطين فيها",
        "بعيدا بقي م مصدقه ان المزه اللي كانت معايا من صغرنا دلوقتي كبرت وعاوزه تتخطب وشويه وتتجوز وتبعد عننا ولسه م مصدقه والله بس فرحانه ليكي موت  والله م مصدقه كبرتي ي بههه وهتتخطبي وبعد كدا م هنعرف نكلمك ربنا يكملك فرحتك ع خير ي نور عيينييييي وان شاء الله اشوفك احلي وارق عروسه  ي حبي والله  حته كتكوته كدا ان شاء الله  يارب ي عيوني وتكمل ليكو احلي فرحه  ي روح قلبيي 🌍❤"
    ];

    // إعدادات حركة الظهور للأسطر والكلمات
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                delay: 0.3,
                staggerChildren: 0.15, // الفارق الزمني بين ظهور كل سطر والآخر
            }
        }
    };

    const lineVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <motion.section
            className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden text-white bg-[#030014] selection:bg-purple-500/30"
        >
            {/* 1. الخلفية */}
            <div className="absolute inset-0 z-0">
                <motion.img
                    initial={{ scale: 1.2, filter: 'blur(10px)' }}
                    animate={{ scale: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=2000"
                    className="w-full h-full object-cover opacity-60 scale-110"
                    alt="Background"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#030014]/80 via-transparent to-[#030014]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-500/10 via-transparent to-transparent" />
            </div>

            {/* 2. المحتوى الرئيسي */}
            <motion.div style={{ y: y1, opacity }} className="z-20 flex flex-col items-center text-center px-4 max-w-xl mx-auto w-full">
                
                {/* الشارة */}
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="mb-3 px-5 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md shadow-inner flex items-center gap-2"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
                    </span>
                    <span className="text-[10px] tracking-[0.3em] uppercase font-medium text-pink-200/70">
                        إلى أغلى ما أملك
                    </span>
                </motion.div>

                {/* الاسم */}
                <motion.h1
                    initial={{ letterSpacing: "0.3em", filter: "blur(10px)", opacity: 0 }}
                    animate={{ letterSpacing: "0.05em", filter: "blur(0px)", opacity: 1 }}
                    transition={{ duration: 1.2, ease: "circOut" }}
                    className="text-4xl md:text-7xl font-black leading-none mb-4"
                >
                    <span className="bg-clip-text text-transparent bg-gradient-to-t from-gray-400 via-white to-white drop-shadow-[0_0_35px_rgba(255,255,255,0.3)]">
                        Huda
                    </span>
                </motion.h1>

                {/* صندوق الرسالة بسكرول مضبوط وتنسيق أسطر منظم */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    dir="rtl"
                    className="w-full text-sm md:text-base font-normal text-white/90 bg-white/10 p-5 rounded-2xl border border-white/15 backdrop-blur-md max-h-[35vh] overflow-y-auto text-right dir-rtl shadow-2xl space-y-4"
                >
                    {lines.map((line, lineIndex) => (
                        <motion.p 
                            key={lineIndex} 
                            variants={lineVariants}
                            className="leading-relaxed block"
                        >
                            {/* تقسيم السطر إلى كلمات لضمان عدم تقطع الحروف العربية */}
                            {line.split(" ").map((word, wordIndex) => (
                                <span key={wordIndex} className="inline-block ml-1">
                                    {word}
                                </span>
                            ))}
                        </motion.p>
                    ))}
                </motion.div>
            </motion.div>

            {/* 3. زر التمرير */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="absolute bottom-10 z-20"
            >
                <button 
                    onClick={scrollToNext}
                    className="group flex flex-col items-center gap-2 transition-all duration-300"
                >
                    <span className="text-[9px] tracking-[0.4em] uppercase text-white/40 group-hover:text-white">إكتشف المزيد</span>
                    <div className="w-[22px] h-[36px] border-[1.5px] border-white/20 rounded-full p-1 flex justify-center">
                        <motion.div 
                            animate={{ y: [0, 10, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="w-1 h-1.5 bg-pink-500 rounded-full shadow-[0_0_10px_#ec4899]"
                        />
                    </div>
                </button>
            </motion.div>
        </motion.section>
    );
};

export default Hero;