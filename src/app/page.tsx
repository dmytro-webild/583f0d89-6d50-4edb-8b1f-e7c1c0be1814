"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import HeroBillboardCarousel from "@/components/sections/hero/HeroBillboardCarousel";
import MetricSplitMediaAbout from "@/components/sections/about/MetricSplitMediaAbout";
import FeatureCardSix from "@/components/sections/feature/FeatureCardSix";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import BlogCardOne from "@/components/sections/blog/BlogCardOne";
import MetricCardTwo from "@/components/sections/metrics/MetricCardTwo";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterBase from "@/components/sections/footer/FooterBase";
import { Briefcase, Code, Send, Sparkles, Trophy, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="mediumLarge"
      sizing="largeSmallSizeLargeTitles"
      background="circleGradient"
      cardStyle="glass-depth"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="solid"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Suhrob"
          navItems={[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Projects", id: "projects" },
            { name: "Bots", id: "bots" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCarousel
          title="Hi, I'm Suhrob — Developer & Creator"
          description="I build modern websites, powerful Telegram bots, and innovative digital tools. Passionate about creating elegant solutions that solve real problems. Let's turn your ideas into reality."
          background={{ variant: "circleGradient" }}
          tag="Building the Future"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "View Projects", href: "#projects" },
            { text: "Contact Me", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AxvPAmOm73EXwjJd9hUWDSBBg9/a-sleek-developer-workspace-with-multipl-1773547214829-6594c5be.png",              imageAlt: "Developer workspace with modern tech setup"
            }
          ]}
        />
      </div>

      <div id="about" data-section="about">
        <MetricSplitMediaAbout
          title="About Me"
          description="I'm a passionate developer and creator focused on building beautiful, functional digital experiences. With expertise in web development, automation, and innovative solutions, I help transform concepts into high-performance applications. My journey combines technical excellence with creative problem-solving."
          tag="Developer & Creator"
          tagIcon={Code}
          tagAnimation="slide-up"
          imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AxvPAmOm73EXwjJd9hUWDSBBg9/a-professional-portrait-of-a-young-devel-1773547211525-bfca6f37.png"
          imageAlt="Suhrob - Young Developer and Creator"
          mediaAnimation="blur-reveal"
          metrics={[
            { value: "50+", title: "Projects Completed" },
            { value: "20+", title: "Bots & Tools" },
            { value: "100%", title: "Client Satisfaction" },
            { value: "5+", title: "Years Experience" }
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={true}
        />
      </div>

      <div id="skills" data-section="skills">
        <FeatureCardSix
          title="Skills & Expertise"
          description="A comprehensive toolkit of modern technologies and development practices that power innovative solutions."
          tag="Technical Proficiency"
          tagIcon={Zap}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[
            {
              id: 1,
              title: "HTML & CSS",              description: "Semantic markup and responsive design crafting beautiful, accessible web interfaces.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AxvPAmOm73EXwjJd9hUWDSBBg9/a-clean-modern-icon-representing-html-cs-1773547211352-18943963.png",              imageAlt: "HTML & CSS Icon"
            },
            {
              id: 2,
              title: "JavaScript",              description: "Dynamic, interactive experiences with modern JavaScript frameworks and vanilla implementations.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AxvPAmOm73EXwjJd9hUWDSBBg9/a-clean-modern-icon-representing-javascr-1773547211664-1732e7f5.png",              imageAlt: "JavaScript Icon"
            },
            {
              id: 3,
              title: "Web Development",              description: "Full-stack development including frontend frameworks, backend services, and database integration.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AxvPAmOm73EXwjJd9hUWDSBBg9/a-clean-modern-icon-representing-web-dev-1773547213121-2b51f9d2.png",              imageAlt: "Web Development Icon"
            },
            {
              id: 4,
              title: "Bot Development",              description: "Intelligent Telegram bots and automation scripts that streamline workflows and enhance productivity.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AxvPAmOm73EXwjJd9hUWDSBBg9/a-clean-modern-icon-representing-bot-dev-1773547211391-3f55cd1b.png",              imageAlt: "Bot Development Icon"
            },
            {
              id: 5,
              title: "UI/UX Design",              description: "User-centered design principles creating intuitive interfaces that delight users.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AxvPAmOm73EXwjJd9hUWDSBBg9/a-clean-modern-icon-representing-ui-ux-d-1773547211281-87dde9dc.png",              imageAlt: "UI/UX Design Icon"
            },
            {
              id: 6,
              title: "Automation & Tools",              description: "Custom automation solutions and development tools that increase efficiency and reduce manual work.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AxvPAmOm73EXwjJd9hUWDSBBg9/a-clean-modern-icon-representing-automat-1773547211406-674f80c2.png",              imageAlt: "Automation Tools Icon"
            }
          ]}
        />
      </div>

      <div id="projects" data-section="projects">
        <ProductCardTwo
          title="Featured Projects"
          description="Showcasing innovative websites, applications, and digital solutions built with modern technologies and creative vision."
          tag="Portfolio Showcase"
          tagIcon={Briefcase}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          gridVariant="bento-grid"
          animationType="slide-up"
          products={[
            {
              id: "project-1",              brand: "Web Development",              name: "Modern Portfolio Platform",              price: "Custom",              rating: 5,
              reviewCount: "10",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AxvPAmOm73EXwjJd9hUWDSBBg9/a-beautiful-modern-website-interface-sho-1773547212757-5fffb716.png",              imageAlt: "Modern Portfolio Website Interface"
            },
            {
              id: "project-2",              brand: "Bot Development",              name: "Advanced Telegram Bot Suite",              price: "Custom",              rating: 5,
              reviewCount: "8",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AxvPAmOm73EXwjJd9hUWDSBBg9/a-telegram-bot-interface-or-chat-applica-1773547211765-cafe90de.png",              imageAlt: "Telegram Bot Interface"
            },
            {
              id: "project-3",              brand: "Web Application",              name: "Real-Time Analytics Dashboard",              price: "Custom",              rating: 5,
              reviewCount: "12",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AxvPAmOm73EXwjJd9hUWDSBBg9/an-interactive-web-application-dashboard-1773547212956-be1c561b.png",              imageAlt: "Analytics Dashboard Interface"
            }
          ]}
        />
      </div>

      <div id="bots" data-section="bots">
        <BlogCardOne
          title="Bots & Automation Tools"
          description="Innovative Telegram bots and automation utilities designed to streamline workflows and enhance productivity."
          tag="Automation Solutions"
          tagIcon={Zap}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          blogs={[
            {
              id: "bot-1",              category: "Telegram Bot",              title: "Smart Task Manager Bot",              excerpt: "An intelligent bot that helps users manage tasks, set reminders, and organize their workflow seamlessly through Telegram.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AxvPAmOm73EXwjJd9hUWDSBBg9/a-screenshot-or-icon-representing-a-tele-1773547211865-6ea26a00.png?_wi=1",              imageAlt: "Task Manager Bot Interface",              authorName: "Suhrob",              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AxvPAmOm73EXwjJd9hUWDSBBg9/a-professional-portrait-of-a-young-devel-1773547211525-bfca6f37.png",              date: "2024"
            },
            {
              id: "bot-2",              category: "Automation Tool",              title: "Workflow Automation Suite",              excerpt: "Powerful automation tools that reduce manual work, streamline repetitive tasks, and integrate with multiple platforms effortlessly.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AxvPAmOm73EXwjJd9hUWDSBBg9/a-screenshot-or-icon-representing-an-aut-1773547211795-c3cc19f4.png",              imageAlt: "Workflow Automation Tool",              authorName: "Suhrob",              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AxvPAmOm73EXwjJd9hUWDSBBg9/a-professional-portrait-of-a-young-devel-1773547211525-bfca6f37.png",              date: "2024"
            },
            {
              id: "bot-3",              category: "Custom Script",              title: "Data Processing Utility",              excerpt: "A specialized script for processing, analyzing, and transforming data with precision and efficiency for various applications.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AxvPAmOm73EXwjJd9hUWDSBBg9/a-screenshot-or-icon-representing-a-cust-1773547211876-15411d02.png",              imageAlt: "Data Processing Utility",              authorName: "Suhrob",              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AxvPAmOm73EXwjJd9hUWDSBBg9/a-professional-portrait-of-a-young-devel-1773547211525-bfca6f37.png",              date: "2024"
            },
            {
              id: "bot-4",              category: "Telegram Bot",              title: "Content Management Bot",              excerpt: "A comprehensive bot for managing content distribution, scheduling posts, and automating publishing workflows across platforms.",              imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AxvPAmOm73EXwjJd9hUWDSBBg9/a-screenshot-or-icon-representing-a-tele-1773547211865-6ea26a00.png?_wi=2",              imageAlt: "Content Management Bot",              authorName: "Suhrob",              authorAvatar: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AxvPAmOm73EXwjJd9hUWDSBBg9/a-professional-portrait-of-a-young-devel-1773547211525-bfca6f37.png",              date: "2024"
            }
          ]}
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardTwo
          title="My Achievements"
          description="Metrics that reflect dedication, innovation, and the impact of my work in the tech industry."
          tag="Success Metrics"
          tagIcon={Trophy}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          gridVariant="uniform-all-items-equal"
          animationType="scale-rotate"
          metrics={[
            { id: "metric-1", value: "50+", description: "Projects Delivered" },
            { id: "metric-2", value: "20+", description: "Bots Created" },
            { id: "metric-3", value: "100%", description: "Client Satisfaction" },
            { id: "metric-4", value: "1000+", description: "Hours of Code" }
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Get In Touch"
          tagIcon={Send}
          tagAnimation="slide-up"
          title="Let's Create Something Amazing"
          description="Have a project in mind? I'd love to hear about it. Let's collaborate and bring your ideas to life."
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={false}
          buttons={[
            { text: "Send Email", href: "mailto:suhrob@example.com" },
            { text: "Open Telegram", href: "https://t.me/suhrob" },
            { text: "View GitHub", href: "https://github.com/suhrob" }
          ]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="Suhrob"
          copyrightText="© 2025 Suhrob Mamadaliyev. All rights reserved."
          columns={[
            {
              title: "Navigation",              items: [
                { label: "Home", href: "#" },
                { label: "About", href: "#about" },
                { label: "Skills", href: "#skills" },
                { label: "Projects", href: "#projects" }
              ]
            },
            {
              title: "Connect",              items: [
                { label: "Telegram", href: "https://t.me/suhrob" },
                { label: "GitHub", href: "https://github.com/suhrob" },
                { label: "Email", href: "mailto:suhrob@example.com" },
                { label: "LinkedIn", href: "https://linkedin.com/in/suhrob" }
              ]
            },
            {
              title: "Resources",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Sitemap", href: "#" },
                { label: "Contact", href: "#contact" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}