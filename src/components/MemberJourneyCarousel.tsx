import { useState, useEffect } from "react";
import { UserPlus, Gift, Crown } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

const MemberJourneyCarousel = () => {
  const { t } = useTranslation();
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  const journeySteps = [
    {
      id: 1,
      title: t("journey.step1Title"),
      icon: UserPlus,
      description: t("journey.step1Desc"),
      color: "from-blue-500 to-cyan-500",
      bgColor: "bg-blue-50",
      features: [t("journey.step1Feat1"), t("journey.step1Feat2")],
    },
    {
      id: 2,
      title: t("journey.step2Title"),
      icon: Gift,
      description: t("journey.step2Desc"),
      color: "from-emerald-500 to-teal-500",
      bgColor: "bg-emerald-50",
      features: [t("journey.step2Feat1"), t("journey.step2Feat2"), t("journey.step2Feat3"), t("journey.step2Feat4"), t("journey.step2Feat5"), t("journey.step2Feat6")],
    },
    {
      id: 3,
      title: t("journey.step3Title"),
      icon: Crown,
      description: t("journey.step3Desc"),
      color: "from-primary to-purple-500",
      bgColor: "bg-primary/5",
      features: [t("journey.step3Feat1"), t("journey.step3Feat2"), t("journey.step3Feat3"), t("journey.step3Feat4")],
    },
  ];

  useEffect(() => {
    if (!api) return;

    setCurrent(api.selectedScrollSnap());
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });

    const interval = setInterval(() => {
      const next = api.selectedScrollSnap() + 1;
      if (next < journeySteps.length) {
        api.scrollTo(next);
      } else {
        api.scrollTo(0);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [api]);

  return (
    <div className="w-full mt-8">
      <p className="text-center text-sm font-semibold text-foreground mb-4 uppercase tracking-wide bg-card/80 backdrop-blur-sm rounded-full px-4 py-2 w-fit mx-auto shadow-soft border border-border">
        {t("journey.heading")}
      </p>
      
      <Carousel
        setApi={setApi}
        opts={{
          align: "start",
          loop: false,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2">
          {journeySteps.map((step) => (
            <CarouselItem key={step.id} className="pl-2 basis-full sm:basis-1/2">
              <div className={`relative overflow-hidden ${step.bgColor} rounded-xl p-4 border border-border/50 h-full`}>
                {/* Step number */}
                <div className={`absolute top-2 right-2 w-6 h-6 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center`}>
                  <span className="text-xs font-bold text-white">{step.id}</span>
                </div>
                
                {/* Icon */}
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-3 shadow-sm`}>
                  <step.icon className="w-6 h-6 text-white" />
                </div>
                
                {/* Content */}
                <h3 className="font-display font-bold text-base text-foreground mb-1">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {step.description}
                </p>
                
                {/* Features */}
              <ul className="space-y-1.5">
                  {step.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-foreground/80">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${step.color} flex-shrink-0 mt-[5px]`} />
                      <span className="min-w-0 break-words">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        
        {/* Navigation: arrows + dots */}
        <div className="flex items-center justify-center gap-3 mt-4">
          <CarouselPrevious className="static translate-x-0 translate-y-0 h-7 w-7" />
          
          {/* Dots indicator */}
          <div className="flex gap-1.5">
            {journeySteps.map((_, idx) => (
              <button
                key={idx}
                onClick={() => api?.scrollTo(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  current === idx
                    ? "bg-primary w-4"
                    : "bg-muted-foreground/30 w-1.5"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
          
          <CarouselNext className="static translate-x-0 translate-y-0 h-7 w-7" />
        </div>
      </Carousel>
    </div>
  );
};

export default MemberJourneyCarousel;
