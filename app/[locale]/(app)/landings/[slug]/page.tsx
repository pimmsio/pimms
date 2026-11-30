import { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getPage, getPages } from "@/lib/mdx";
import { MDXRemote } from "next-mdx-remote/rsc";
import React from "react";
import { twMerge } from "tailwind-merge";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import { rehypeOlStartCounter } from "@/lib/mdx/rehypeOlStartCounter";
import remarkDirective from "remark-directive";
import { remarkIframeDirective } from "@/lib/mdx/remarkIframeDirective";
import { remarkFaqDirective } from "@/lib/mdx/remarkFaqDirective";
import { remarkCtaPlaceholder } from "@/lib/mdx/remarkCtaDirective";
import { remarkCustomDirectives } from "@/lib/mdx/remarkCustomDirectives";
import { remarkAtSyntax } from "@/lib/mdx/remark-at-syntax";
import { cn, generatePagesMetadata, getCanonicalLink } from "@/lib/utils";
import { landingFolders, locales } from "@/i18n/config";
import { Zap } from "@/components/icons/custom-icons";
import { notFound } from "next/navigation";
import { FaCreditCard, FaLock } from "@/components/icons/custom-icons";

// Import MDX components
import { Highlight } from "@/components/mdx/Highlight";
import { TextHighlight } from "@/components/mdx/TextHighlight";
import { Pre } from "@/components/mdx/Pre";
import TallyIframe from "@/components/mdx/TallyIframe";
import { Slide } from "@/components/mdx/Slide";
import { CallToAction } from "@/components/mdx/CallToAction";
import { Faq } from "@/components/mdx/Faq";
import { Figure } from "@/components/mdx/Figure";
import { InfoSection } from "@/components/mdx/InfoSection";
import { LinkCards, LinkCard } from "@/components/mdx/LinkCards";
import { Quote } from "@/components/mdx/Quote";
import { Steps, Step, StepCompleted } from "@/components/mdx/Steps";
import { FaqStructuredData } from "@/components/mdx/FaqStructuredData";
import { AnimatedCentered } from "@/components/mdx/AnimatedCentered";
import { BlurFade } from "@/components/magicui/blur-fade";
import { Testimonial } from "@/components/mdx/Testimonial";
import { TestimonialsGrid } from "@/components/mdx/TestimonialsGrid";

// Import landing components
import { Hero } from "@/components/landings/hero";
import { Avatars } from "@/components/landings/avatars";
import { Problem } from "@/components/landings/problem";
import Header from "@/components/landings/header";
import ImageSlide from "@/components/landings/Image-slide";
import VimeoVideoSlide from "@/components/landings/VimeoVideoSlide";
import YoutubeVideoSlide from "@/components/landings/YoutubeVideoSlide";

import Footer from "@/components/footer/footer";
import { AskAI } from "@/components/cta/AskAI";
import LogosCircle from "@/components/logos-circle";
import CtaButtonBig from "@/components/cta/CtaButtonBig";
import BouncingImages from "@/components/landings/BouncingImages";
import IntegrationsGrid from "@/components/landings/integrations-grid";
import LeadScoringAnimatedList from "@/components/landings/LeadScoringAnimatedList";
import ConversionFlipCard from "@/components/landings/ConversionFlipCard";
import HeroBenefits from "@/components/landings/hero-benefits";
import ContactSidebar from "@/components/landings/contact-sidebar";
import { LinkedinTestimonialsRibbon } from "@/components/landings/LinkedinTestimonialsRibbon";
import { LinkedinPost } from "@/components/linkedin-post";

// Import generic content components
import {
  H1,
  H2,
  H3,
  H4,
  Summary,
  Text,
  SmallText,
  Label,
  List,
  Item,
  Feature,
  FeatureTitle,
  FeatureText,
  FeatureCard,
  IconBox,
  Group,
  Features,
  CTA,
  Fast,
  CtaBottomText,
  WithoutPimms,
  Video,
  Centered,
  Section,
  TwoColumns,
  Column,
  Primary,
  TitleIcon,
  HideOnMobile,
  HideOnDesktop,
  InlineLogo
} from "@/components/mdx/content";

// Dynamic import chart components for better performance
import nextDynamic from "next/dynamic";

const AnalyticsDemo = nextDynamic(
  () => import("@/components/charts/analytics-demo").then((mod) => ({ default: mod.AnalyticsDemo })),
  {
    loading: () => <div className="w-full h-[220px] bg-gray-50 animate-pulse rounded-lg" />
  }
);

const Referer = nextDynamic(() => import("@/components/charts/referer"), {
  loading: () => <div className="w-full h-[220px] bg-gray-50 animate-pulse rounded-lg" />
});

const FilterFeature = nextDynamic(
  () => import("@/components/landings/filter-feature").then((mod) => ({ default: mod.FilterFeature })),
  {
    loading: () => <div className="w-full h-[220px] bg-gray-50 animate-pulse rounded-lg" />
  }
);

import {
  PricingCard,
  PricingTitle,
  PricingSubtitle,
  PricingPrice,
  PricingCta,
  PricingFeatures,
  PricingFeature,
  PricingHeader,
  PricingTitleGroup
} from "@/components/mdx/PricingComponents";

import {
  InlinePricing,
  InlinePricingFeatureItem,
  InlinePricingFeatureList,
  InlinePricingPlanLimit,
  InlinePricingPlanName,
  InlinePricingPlanRetention
} from "@/components/pricing/InlinePricing";

import CtaDemo from "@/components/cta/CtaDemo";
import DelegateTrackingCTA from "@/components/cta/DelegateTrackingCTA";
import {
  ComparisonContainer,
  ComparisonHeader,
  ComparisonRow,
  ComparisonCategory
} from "@/components/landings/ComparisonTable";
import AvatarFunnel from "../../../../../components/landings/AvatarFunnel";
import HeroRibbon from "../../../../../components/landings/HeroRibbon";
import { SwapRotate } from "../../../../../components/magicui/swap-rotate";
import { H1 as BaseH1, H1Subtitle } from "@/components/base/h1";
import {
  CompareTable,
  CompareCategory,
  CompareFeatureValue,
  CompareFeatureCheck,
  CompareFeatureSupport
} from "@/components/pricing/CompareTable";
import { CurrencyToggle } from "@/components/pricing/CurrencyToggle";
import {
  PricingHero,
  PricingPlanTabs,
  PricingPlanTab,
  PricingPlanPanel,
  PricingPlanDescription,
  PricingPlanCards,
  PricingPlanFeatureListTitle,
  PricingPlanFeatureList,
  PricingPlanFeature,
  PricingAllPlansGrid
} from "@/components/pricing/pricing-hero";
import { ContactSalesForm } from "@/components/contact-sales/ContactSalesForm";
import { CheckList, CheckListItem } from "@/components/contact-sales/CheckList";
import { LeadMagnetProvider } from "@/components/lead-magnet/LeadMagnetProvider";
import { TrackingGuideSection } from "@/components/lead-magnet/TrackingGuideSection";

export async function generateMetadata({ params }: MetadataProps): Promise<Metadata> {
  const { slug, locale } = await params;

  try {
    const page = getPage(locale, landingFolders, slug);

    return generatePagesMetadata({
      params,
      dir: "landings",
      slug,
      metadata: page.metadata
    });
  } catch {
    notFound();
  }
}

export async function generateStaticParams() {
  const allParams = [];

  for (const locale of locales) {
    const pages = getPages(locale, landingFolders);
    allParams.push(
      ...pages.map((page) => ({
        locale,
        slug: page.slug
      }))
    );
  }

  return allParams;
}

// Enable static generation with revalidation
export const revalidate = 86400; // Revalidate once a day: content only changes on deploy, hourly ISR writes were the top Vercel usage line
export const dynamic = "force-static";

export default async function LandingPage({ params }: { params: Promise<{ slug: string; locale: string }> }) {
  const { slug, locale } = await params;

  // Set locale for server components - CRITICAL for static generation with next-intl
  setRequestLocale(locale);

  const seedNonce = `${slug}-${locale}`;

  let page;
  try {
    page = getPage(locale, landingFolders, slug);
  } catch {
    notFound();
  }

  const components = {
    // Layout components
    Slide,
    Section,
    Header,
    Footer: () => (
      <>
        <AskAI locale={locale} />
        <Footer showRef={true} showApps={true} />
      </>
    ),
    H1: BaseH1,
    H1Subtitle,
    CurrencyToggle,
    PricingHero: (props: React.ComponentProps<typeof PricingHero>) => <PricingHero locale={locale} {...props} />,
    PricingPlanTabs,
    PricingPlanTab,
    PricingPlanPanel,
    PricingPlanDescription,
    PricingPlanCards,
    PricingPlanFeatureListTitle,
    PricingPlanFeatureList,
    PricingPlanFeature,
    PricingAllPlansGrid: (props: React.ComponentProps<typeof PricingAllPlansGrid>) => (
      <PricingAllPlansGrid locale={locale} {...props} />
    ),
    CompareTable: (props: React.ComponentProps<typeof CompareTable>) => <CompareTable locale={locale} {...props} />,
    CompareCategory,
    CompareFeatureValue,
    CompareFeatureCheck,
    CompareFeatureSupport,
    ContactSalesForm,
    CheckList,
    CheckListItem,

    // Landing page specific components
    Avatars: ({ children }: { children?: React.ReactNode }) => {
      return <Avatars>{children || null}</Avatars>;
    },
    Hero,
    Problem,

    // Composable pricing components
    PricingCard,
    PricingTitle,
    PricingSubtitle,
    PricingPrice,
    PricingCta,
    PricingFeatures,
    PricingFeature,
    PricingHeader,
    PricingTitleGroup,
    InlinePricing,
    InlinePricingFeatureList,
    InlinePricingFeatureItem,
    InlinePricingPlanName,
    InlinePricingPlanLimit,
    InlinePricingPlanRetention,
    BouncingImages: () => <BouncingImages tkey="landing" />,
    LogosCircle,
    IntegrationsGrid,
    HeroRibbon: (props: any) => <HeroRibbon seedNonce={seedNonce} {...props} />,
    AvatarFunnel: (props: any) => <AvatarFunnel seedNonce={seedNonce} {...props} />,
    ConversionFlipCard,
    ImageSlide,
    VimeoVideoSlide,
    YoutubeVideoSlide,
    HeroBenefits,
    SwapRotate,
    ContactSidebar,
    ComparisonContainer,
    ComparisonHeader,
    ComparisonRow,
    ComparisonCategory,

    // Testimonial components
    Testimonial,
    TestimonialsGrid,
    LinkedinTestimonialsRibbon,
    LinkedinPost: (props: any) => <LinkedinPost {...props} className="w-[380px] sm:w-[420px]" />,

    // CTA components
    CtaButton: async ({
      children,
      variant = "default",
      href,
      className
    }: {
      children?: React.ReactNode;
      variant?: "default" | "secondary" | "outline";
      href?: string;
      className?: string;
    }) => {
      const t = await getTranslations({ locale, namespace: "landing" });
      // If children is provided, use it directly
      if (children) {
        return (
          <CtaButtonBig
            type="sales"
            size="xl"
            variant={variant}
            className={cn("my-2 gap-1 w-full sm:w-fit mx-auto sm:min-w-[380px]", className)}
            value={children}
            href={href}
          />
        );
      }
      // Otherwise use the default translation
      return (
        <CtaButtonBig
          type="sales"
          size="xl"
          variant={variant}
          className="py-3 my-2 w-full md:w-fit mx-auto"
          value={t.rich("cta.main", {
            fast: () => <Zap size={32} fill="currentColor" />,
            large: (chunks: any) => <span className="hidden md:block">{chunks}</span>
          })}
          href={href}
        />
      );
    },
    CtaDemo,
    DelegateTrackingCTA,
    // Content components
    Primary,
    TitleIcon,
    HideOnMobile,
    HideOnDesktop,
    Fast,
    CtaBottomText,
    InlineLogo,

    // Animated components
    AnimatedCentered,
    BlurFade,
    WithoutPimms,
    Video,
    Centered,
    TwoColumns,
    Column,

    // Generic content components (H1 from base is set above)
    H2,
    H3,
    H4,
    Highlight,
    TextHighlight,
    Summary,
    Text,
    Stronger: ({ children, className }: { children: React.ReactNode; className?: string }) => (
      <strong className={cn("font-bold text-lg", className)}>{children}</strong>
    ),
    SmallText,
    Label,
    List,
    Item,
    Feature,
    FeatureTitle,
    FeatureText,
    FeatureCard,
    IconBox,
    Group,
    Features,
    CTA,

    // Map markdown elements to custom components
    h1: H1,
    h2: H2,
    h3: H3,
    h4: H4,
    p: Text,

    // MDX components
    CallToAction,
    Faq,
    InfoSection,
    LinkCards,
    LinkCard: (props: React.ComponentProps<typeof LinkCard>) => <LinkCard {...props} locale={locale} />,
    Figure,
    Quote,
    Steps,
    Step,
    StepCompleted,
    code: Highlight,
    pre: Pre,
    TallyIframe,
    LeadScoringAnimatedList,
    // Ordered list mapping to respect start numbering when lists are split
    ol: ({ children, className, style, start, ...rest }: React.OlHTMLAttributes<HTMLOListElement>) => {
      const styleObj: React.CSSProperties = typeof style === "object" && style !== null ? style : {};
      let startNum = typeof start === "number" ? start : start ? Number(start) : undefined;
      if (!startNum) {
        const maybeDataStart = (rest as any)["data-start"] as any;
        if (maybeDataStart) {
          const n = Number(maybeDataStart);
          if (!Number.isNaN(n)) startNum = n;
        }
      }
      const computedStyle: React.CSSProperties = {
        ...styleObj,
        ...(startNum && startNum > 1 ? { counterReset: `list-counter ${startNum - 1}` } : {})
      };
      return (
        <ol
          {...rest}
          start={startNum}
          style={computedStyle}
          className={twMerge("prose-list-ol my-5 sm:my-6 space-y-2.5 text-gray-600 text-base pl-1", className)}
        >
          {children}
        </ol>
      );
    },

    // Chart components
    AnalyticsDemo: () => <AnalyticsDemo tkey="landing" />,
    Referer: () => <Referer />,
    FilterFeature: () => <FilterFeature tkey="landing" />,
    // Lead magnet
    TrackingGuideSection: () => <TrackingGuideSection locale={locale} />,
    // React Icons
    FaCreditCard,
    FaLock
  };

  const pathname = slug === "home" ? "/" : `/landings/${slug}`;
  const path = getCanonicalLink(locale, pathname);
  const skipLeadMagnet = ["pricing", "contact-sales"].includes(slug);

  return (
    <LeadMagnetProvider locale={locale} disabled={skipLeadMagnet}>
      <MDXRemote
        source={page.content}
        components={components}
        options={{
          mdxOptions: {
            remarkPlugins: [
              remarkGfm,
              remarkDirective,
              remarkAtSyntax,
              remarkIframeDirective,
              remarkFaqDirective,
              remarkCtaPlaceholder,
              remarkCustomDirectives
            ],
            rehypePlugins: [
              rehypeSlug,
              rehypeAutolinkHeadings,
              rehypeOlStartCounter,
              [
                rehypePrettyCode,
                {
                  theme: "github-light",
                  keepBackground: false
                }
              ]
            ]
          }
        }}
      />

      <FaqStructuredData path={path} faqs={page.faqs} locale={locale} />
    </LeadMagnetProvider>
  );
}
