import { RegistryItem } from "@/registry/types";
import { FancyButtonDemo } from "@/registry/components/FancyButton/demo";
import { fancyButtonSnippet } from "@/registry/components/FancyButton/snippet";
import { fancyButtonMeta } from "@/registry/components/FancyButton/meta";
import { FeatureCardDemo } from "@/registry/components/FeatureCard/demo";
import { featureCardSnippet } from "@/registry/components/FeatureCard/snippet";
import { featureCardMeta } from "@/registry/components/FeatureCard/meta";
import { ModalDialogDemo } from "@/registry/components/ModalDialog/demo";
import { modalDialogSnippet } from "@/registry/components/ModalDialog/snippet";
import { modalDialogMeta } from "@/registry/components/ModalDialog/meta";
import { ToastDemo } from "@/registry/components/ToastDemo/demo";
import { toastDemoSnippet } from "@/registry/components/ToastDemo/snippet";
import { toastDemoMeta } from "@/registry/components/ToastDemo/meta";
import { NavbarSimpleDemo } from "@/registry/components/NavbarSimple/demo";
import { navbarSimpleSnippet } from "@/registry/components/NavbarSimple/snippet";
import { navbarSimpleMeta } from "@/registry/components/NavbarSimple/meta";
import { PricingTableDemo } from "@/registry/components/PricingTable/demo";
import { pricingTableSnippet } from "@/registry/components/PricingTable/snippet";
import { pricingTableMeta } from "@/registry/components/PricingTable/meta";
import { StatsGridDemo } from "@/registry/components/StatsGrid/demo";
import { statsGridSnippet } from "@/registry/components/StatsGrid/snippet";
import { statsGridMeta } from "@/registry/components/StatsGrid/meta";
import { TestimonialCardDemo } from "@/registry/components/TestimonialCard/demo";
import { testimonialCardSnippet } from "@/registry/components/TestimonialCard/snippet";
import { testimonialCardMeta } from "@/registry/components/TestimonialCard/meta";
import { EmptyStatePanelDemo } from "@/registry/components/EmptyStatePanel/demo";
import { emptyStatePanelSnippet } from "@/registry/components/EmptyStatePanel/snippet";
import { emptyStatePanelMeta } from "@/registry/components/EmptyStatePanel/meta";
import { StepsTimelineDemo } from "@/registry/components/StepsTimeline/demo";
import { stepsTimelineSnippet } from "@/registry/components/StepsTimeline/snippet";
import { stepsTimelineMeta } from "@/registry/components/StepsTimeline/meta";
import { NewsletterSignupDemo } from "@/registry/components/NewsletterSignup/demo";
import { newsletterSignupSnippet } from "@/registry/components/NewsletterSignup/snippet";
import { newsletterSignupMeta } from "@/registry/components/NewsletterSignup/meta";
import { ProfileSummaryDemo } from "@/registry/components/ProfileSummary/demo";
import { profileSummarySnippet } from "@/registry/components/ProfileSummary/snippet";
import { profileSummaryMeta } from "@/registry/components/ProfileSummary/meta";
import { AlertBannerDemo } from "@/registry/components/AlertBanner/demo";
import { alertBannerSnippet } from "@/registry/components/AlertBanner/snippet";
import { alertBannerMeta } from "@/registry/components/AlertBanner/meta";
import { KeyValueListDemo } from "@/registry/components/KeyValueList/demo";
import { keyValueListSnippet } from "@/registry/components/KeyValueList/snippet";
import { keyValueListMeta } from "@/registry/components/KeyValueList/meta";
import { PaginationSimpleDemo } from "@/registry/components/PaginationSimple/demo";
import { paginationSimpleSnippet } from "@/registry/components/PaginationSimple/snippet";
import { paginationSimpleMeta } from "@/registry/components/PaginationSimple/meta";
import { CompositeFormDemo } from "@/registry/components/CompositeForm/demo";
import { compositeFormSnippet } from "@/registry/components/CompositeForm/snippet";
import { compositeFormMeta } from "@/registry/components/CompositeForm/meta";
import { TabsSwitcherDemo } from "@/registry/components/TabsSwitcher/demo";
import { tabsSwitcherSnippet } from "@/registry/components/TabsSwitcher/snippet";
import { tabsSwitcherMeta } from "@/registry/components/TabsSwitcher/meta";
import { ContextMenuDemo } from "@/registry/components/ContextMenu/demo";
import { contextMenuSnippet } from "@/registry/components/ContextMenu/snippet";
import { contextMenuMeta } from "@/registry/components/ContextMenu/meta";
import { HoverRevealCardDemo } from "@/registry/components/HoverRevealCard/demo";
import { hoverRevealCardSnippet } from "@/registry/components/HoverRevealCard/snippet";
import { hoverRevealCardMeta } from "@/registry/components/HoverRevealCard/meta";
import { TooltipAdvancedDemo } from "@/registry/components/TooltipAdvanced/demo";
import { tooltipAdvancedSnippet } from "@/registry/components/TooltipAdvanced/snippet";
import { tooltipAdvancedMeta } from "@/registry/components/TooltipAdvanced/meta";
import { ScrollStoryDemo } from "@/registry/components/ScrollStory/demo";
import { scrollStorySnippet } from "@/registry/components/ScrollStory/snippet";
import { scrollStoryMeta } from "@/registry/components/ScrollStory/meta";
import { MagneticButtonDemo } from "@/registry/components/MagneticButton/demo";
import { magneticButtonSnippet } from "@/registry/components/MagneticButton/snippet";
import { magneticButtonMeta } from "@/registry/components/MagneticButton/meta";
import { OfflineStateDemo } from "@/registry/components/OfflineState/demo";
import { offlineStateSnippet } from "@/registry/components/OfflineState/snippet";
import { offlineStateMeta } from "@/registry/components/OfflineState/meta";
import { AutoSaveIndicatorDemo } from "@/registry/components/AutoSaveIndicator/demo";
import { autoSaveIndicatorSnippet } from "@/registry/components/AutoSaveIndicator/snippet";
import { autoSaveIndicatorMeta } from "@/registry/components/AutoSaveIndicator/meta";
import { ComponentPlaygroundDemo } from "@/registry/components/ComponentPlayground/demo";
import { componentPlaygroundSnippet } from "@/registry/components/ComponentPlayground/snippet";
import { componentPlaygroundMeta } from "@/registry/components/ComponentPlayground/meta";
import { MotionPresetsDemo } from "@/registry/components/MotionPresets/demo";
import { motionPresetsSnippet } from "@/registry/components/MotionPresets/snippet";
import { motionPresetsMeta } from "@/registry/components/MotionPresets/meta";

export const registry: RegistryItem[] = [
  {
    ...fancyButtonMeta,
    demo: FancyButtonDemo,
    snippet: fancyButtonSnippet
  },
  {
    ...featureCardMeta,
    demo: FeatureCardDemo,
    snippet: featureCardSnippet
  },
  {
    ...modalDialogMeta,
    demo: ModalDialogDemo,
    snippet: modalDialogSnippet
  },
  {
    ...toastDemoMeta,
    demo: ToastDemo,
    snippet: toastDemoSnippet
  },
  {
    ...navbarSimpleMeta,
    demo: NavbarSimpleDemo,
    snippet: navbarSimpleSnippet
  },
  {
    ...pricingTableMeta,
    demo: PricingTableDemo,
    snippet: pricingTableSnippet
  },
  {
    ...statsGridMeta,
    demo: StatsGridDemo,
    snippet: statsGridSnippet
  },
  {
    ...testimonialCardMeta,
    demo: TestimonialCardDemo,
    snippet: testimonialCardSnippet
  },
  {
    ...emptyStatePanelMeta,
    demo: EmptyStatePanelDemo,
    snippet: emptyStatePanelSnippet
  },
  {
    ...stepsTimelineMeta,
    demo: StepsTimelineDemo,
    snippet: stepsTimelineSnippet
  },
  {
    ...newsletterSignupMeta,
    demo: NewsletterSignupDemo,
    snippet: newsletterSignupSnippet
  },
  {
    ...profileSummaryMeta,
    demo: ProfileSummaryDemo,
    snippet: profileSummarySnippet
  },
  {
    ...alertBannerMeta,
    demo: AlertBannerDemo,
    snippet: alertBannerSnippet
  },
  {
    ...keyValueListMeta,
    demo: KeyValueListDemo,
    snippet: keyValueListSnippet
  },
  {
    ...paginationSimpleMeta,
    demo: PaginationSimpleDemo,
    snippet: paginationSimpleSnippet
  },
  {
    ...compositeFormMeta,
    demo: CompositeFormDemo,
    snippet: compositeFormSnippet
  },
  {
    ...tabsSwitcherMeta,
    demo: TabsSwitcherDemo,
    snippet: tabsSwitcherSnippet
  },
  {
    ...contextMenuMeta,
    demo: ContextMenuDemo,
    snippet: contextMenuSnippet
  },
  {
    ...hoverRevealCardMeta,
    demo: HoverRevealCardDemo,
    snippet: hoverRevealCardSnippet
  },
  {
    ...tooltipAdvancedMeta,
    demo: TooltipAdvancedDemo,
    snippet: tooltipAdvancedSnippet
  },
  {
    ...scrollStoryMeta,
    demo: ScrollStoryDemo,
    snippet: scrollStorySnippet
  },
  {
    ...magneticButtonMeta,
    demo: MagneticButtonDemo,
    snippet: magneticButtonSnippet
  },
  {
    ...offlineStateMeta,
    demo: OfflineStateDemo,
    snippet: offlineStateSnippet
  },
  {
    ...autoSaveIndicatorMeta,
    demo: AutoSaveIndicatorDemo,
    snippet: autoSaveIndicatorSnippet
  },
  {
    ...componentPlaygroundMeta,
    demo: ComponentPlaygroundDemo,
    snippet: componentPlaygroundSnippet
  },
  {
    ...motionPresetsMeta,
    demo: MotionPresetsDemo,
    snippet: motionPresetsSnippet
  }
];
