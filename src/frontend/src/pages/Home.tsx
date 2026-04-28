import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle,
  Eye,
  Flame,
  Gem,
  Shield,
  Star,
  ThumbsUp,
  TrendingUp,
  Trophy,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { SERVICE_META } from "../types";
import { ServiceType } from "../types";

const SERVICE_CARDS = [
  {
    type: ServiceType.likes,
    icon: <ThumbsUp className="h-7 w-7" />,
    startPrice: 50,
    badge: "Popular",
    gradient: "from-orange-500/20 to-orange-600/5",
    glowColor: "shadow-[0_0_20px_oklch(0.62_0.3_42/0.35)]",
    borderHover: "hover:border-primary/60",
  },
  {
    type: ServiceType.guild,
    icon: <Users className="h-7 w-7" />,
    startPrice: 80,
    badge: "New",
    gradient: "from-yellow-500/20 to-yellow-600/5",
    glowColor: "shadow-[0_0_20px_oklch(0.78_0.28_70/0.35)]",
    borderHover: "hover:border-accent/60",
  },
  {
    type: ServiceType.level,
    icon: <TrendingUp className="h-7 w-7" />,
    startPrice: 120,
    badge: "Hot",
    gradient: "from-orange-500/20 to-red-600/5",
    glowColor: "shadow-[0_0_20px_oklch(0.62_0.3_42/0.35)]",
    borderHover: "hover:border-primary/60",
  },
  {
    type: ServiceType.visit,
    icon: <Eye className="h-7 w-7" />,
    startPrice: 40,
    badge: null,
    gradient: "from-yellow-400/20 to-orange-500/5",
    glowColor: "shadow-[0_0_20px_oklch(0.78_0.28_70/0.35)]",
    borderHover: "hover:border-accent/60",
  },
  {
    type: ServiceType.diamond,
    icon: <Gem className="h-7 w-7" />,
    startPrice: null,
    badge: "Top-Up",
    gradient: "from-purple-500/20 to-purple-700/5",
    glowColor: "shadow-[0_0_20px_oklch(0.55_0.22_290/0.4)]",
    borderHover: "hover:border-purple-400/60",
  },
];

const STATS = [
  {
    icon: <Trophy className="h-6 w-6" />,
    value: "50K+",
    label: "Orders Completed",
  },
  { icon: <Star className="h-6 w-6" />, value: "5", label: "Premium Services" },
  {
    icon: <Shield className="h-6 w-6" />,
    value: "24/7",
    label: "Support Available",
  },
  { icon: <Zap className="h-6 w-6" />, value: "99%", label: "Success Rate" },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Login with Identity",
    description:
      "Securely authenticate using Internet Identity — no passwords, no leaks, just you.",
    icon: <Shield className="h-8 w-8" />,
  },
  {
    step: "02",
    title: "Choose Your Service",
    description:
      "Pick from Likes, Guild, Level, Visit boosts or Diamond Top-Up. Select your desired tier.",
    icon: <Flame className="h-8 w-8" />,
  },
  {
    step: "03",
    title: "Watch It Happen",
    description:
      "Our automated systems get to work instantly. Track your order progress in real time.",
    icon: <Zap className="h-8 w-8" />,
  },
];

const TRUST_POINTS = [
  "Instant delivery on most services",
  "Credits-based system — no external payments",
  "Secure & encrypted transactions",
  "Dedicated support team",
];

export function HomePage() {
  const { isAuthenticated, login } = useInternetIdentity();

  const handleCTA = () => {
    if (!isAuthenticated) {
      login();
    } else {
      document
        .getElementById("services")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full">
      {/* ── HERO ── */}
      <section
        className="relative min-h-[90vh] flex items-center overflow-hidden"
        data-ocid="home.hero_section"
      >
        {/* Background image layer */}
        <div className="absolute inset-0">
          <img
            src="/assets/generated/hero-freefire.dim_1400x560.jpg"
            alt="Free Fire gaming action scene"
            className="w-full h-full object-cover object-top opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        {/* Decorative fire-glow orb */}
        <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-72 h-72 rounded-full bg-accent/10 blur-[100px] pointer-events-none" />

        <div className="relative container mx-auto px-4 py-24">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-6 px-4 py-1.5 text-xs font-display tracking-widest uppercase gradient-fire text-primary-foreground border-0 shadow-glow">
                🔥 Free Fire Services Hub
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display font-black text-5xl md:text-7xl leading-[0.95] tracking-tight mb-6"
            >
              <span className="text-foreground">DOMINATE</span>
              <br />
              <span className="text-primary text-glow">FREE FIRE</span>
              <br />
              <span className="text-accent">LIKE A PRO</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="font-body text-lg md:text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed"
            >
              Access Premium Boosting Services &amp; Top-Ups for Ultimate Gaming
              Success. Automated, fast, and secure.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-4 items-center"
            >
              <Button
                size="lg"
                onClick={handleCTA}
                className="gradient-fire text-primary-foreground border-0 shadow-glow font-display font-bold text-sm tracking-widest uppercase px-8 py-6 hover:opacity-90 transition-smooth"
                data-ocid="home.hero_cta_button"
              >
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() =>
                  document
                    .getElementById("services")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="border-border text-muted-foreground hover:text-foreground hover:bg-muted/60 font-display font-bold text-sm tracking-widest uppercase px-8 py-6 transition-smooth"
                data-ocid="home.explore_services_button"
              >
                Explore Services
              </Button>
            </motion.div>

            {/* Trust micro-copy */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-10 flex flex-wrap gap-x-6 gap-y-2"
            >
              {TRUST_POINTS.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <CheckCircle className="h-3.5 w-3.5 text-primary shrink-0" />
                  {point}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section
        className="bg-card border-y border-border"
        data-ocid="home.stats_section"
      >
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center gap-2 text-center"
                data-ocid={`home.stat.${i + 1}`}
              >
                <div className="text-primary">{stat.icon}</div>
                <div className="font-display font-black text-3xl text-foreground text-glow">
                  {stat.value}
                </div>
                <div className="font-body text-xs text-muted-foreground uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ── */}
      <section
        id="services"
        className="bg-background py-24"
        data-ocid="home.services_section"
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <Badge className="mb-4 px-3 py-1 text-xs tracking-widest uppercase bg-primary/10 text-primary border-primary/20">
              Our Services
            </Badge>
            <h2 className="font-display font-black text-4xl md:text-5xl text-foreground mb-4">
              CHOOSE YOUR{" "}
              <span className="text-primary text-glow">POWER-UP</span>
            </h2>
            <p className="font-body text-muted-foreground max-w-xl mx-auto text-lg">
              Five premium services to take your Free Fire career to the next
              level.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {SERVICE_CARDS.map((card, i) => {
              const meta = SERVICE_META[card.type];
              const isLast = i === SERVICE_CARDS.length - 1;
              const href =
                card.type === ServiceType.diamond
                  ? "/diamonds"
                  : `/services/${card.type}`;

              return (
                <motion.div
                  key={card.type}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={
                    isLast && SERVICE_CARDS.length % 2 !== 0
                      ? "sm:col-span-2 lg:col-span-1 xl:col-span-1"
                      : ""
                  }
                  data-ocid={`home.service_card.${i + 1}`}
                >
                  <Card
                    className={`relative group h-full flex flex-col bg-card border border-border ${card.borderHover} transition-smooth cursor-pointer overflow-hidden`}
                  >
                    {/* Gradient overlay */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-100 transition-smooth pointer-events-none`}
                    />

                    {card.badge && (
                      <div className="absolute top-3 right-3 z-10">
                        <Badge className="text-[10px] font-display tracking-widest uppercase bg-primary/15 text-primary border-primary/30 px-2 py-0.5">
                          {card.badge}
                        </Badge>
                      </div>
                    )}

                    <div className="relative p-6 flex flex-col gap-4 flex-1">
                      {/* Icon */}
                      <div
                        className={`w-14 h-14 flex items-center justify-center rounded-xl gradient-fire text-primary-foreground ${card.glowColor} group-hover:scale-110 transition-smooth`}
                      >
                        {card.icon}
                      </div>

                      {/* Name */}
                      <div>
                        <h3 className="font-display font-black text-lg text-foreground uppercase tracking-wide">
                          {meta.name}
                        </h3>
                        {card.startPrice !== null ? (
                          <p className="text-xs text-primary font-body mt-0.5">
                            From{" "}
                            <span className="font-bold">
                              {card.startPrice} CR
                            </span>
                          </p>
                        ) : (
                          <p className="text-xs text-muted-foreground font-body mt-0.5">
                            Credits-based pricing
                          </p>
                        )}
                      </div>

                      {/* Description */}
                      <p className="font-body text-sm text-muted-foreground leading-relaxed flex-1">
                        {meta.description}
                      </p>

                      {/* CTA */}
                      <Link to={href as "/diamonds"}>
                        <Button
                          size="sm"
                          className="w-full gradient-fire text-primary-foreground border-0 font-display font-bold text-xs tracking-widest uppercase shadow-glow hover:opacity-90 transition-smooth group-hover:shadow-[0_0_30px_oklch(0.62_0.3_42/0.5)]"
                          data-ocid={`home.service_order_button.${i + 1}`}
                        >
                          Order Now
                          <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                        </Button>
                      </Link>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section
        className="bg-muted/30 border-y border-border py-24"
        data-ocid="home.how_it_works_section"
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <Badge className="mb-4 px-3 py-1 text-xs tracking-widest uppercase bg-accent/10 text-accent border-accent/20">
              Simple Process
            </Badge>
            <h2 className="font-display font-black text-4xl md:text-5xl text-foreground mb-4">
              HOW IT <span className="text-accent text-glow">WORKS</span>
            </h2>
            <p className="font-body text-muted-foreground max-w-lg mx-auto text-lg">
              Three simple steps to supercharge your Free Fire account.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-16 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-0.5 bg-gradient-to-r from-primary/40 via-accent/40 to-primary/40" />

            {HOW_IT_WORKS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex flex-col items-center text-center gap-5"
                data-ocid={`home.step.${i + 1}`}
              >
                {/* Step icon circle */}
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl gradient-fire flex items-center justify-center text-primary-foreground shadow-glow z-10 relative">
                    {step.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-accent flex items-center justify-center text-accent-foreground text-xs font-display font-black border-2 border-background">
                    {step.step}
                  </div>
                </div>

                <div>
                  <h3 className="font-display font-black text-lg text-foreground uppercase tracking-wide mb-2">
                    {step.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center mt-14"
          >
            <Button
              size="lg"
              onClick={handleCTA}
              className="gradient-fire text-primary-foreground border-0 shadow-glow font-display font-bold text-sm tracking-widest uppercase px-10 py-6 hover:opacity-90 transition-smooth"
              data-ocid="home.hiw_cta_button"
            >
              Start Boosting Now
              <Flame className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* ── TRUST SECTION ── */}
      <section className="bg-background py-20" data-ocid="home.trust_section">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto rounded-2xl bg-card border border-border overflow-hidden shadow-glow">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Left — headline */}
              <div className="p-10 flex flex-col justify-center bg-gradient-to-br from-primary/15 via-card to-card border-r border-border">
                <Badge className="mb-4 w-fit px-3 py-1 text-xs tracking-widest uppercase bg-primary/10 text-primary border-primary/20">
                  Why Choose Us
                </Badge>
                <h2 className="font-display font-black text-3xl md:text-4xl text-foreground mb-4 uppercase leading-tight">
                  YOUR GAME.{" "}
                  <span className="text-primary text-glow">YOUR RULES.</span>
                </h2>
                <p className="font-body text-muted-foreground text-base leading-relaxed">
                  Empire Services is built by gamers, for gamers. We prioritize
                  speed, security, and satisfaction in every order.
                </p>
              </div>

              {/* Right — list */}
              <div className="p-10 flex flex-col justify-center gap-4">
                {[
                  {
                    id: "instant",
                    icon: <Zap className="h-4 w-4" />,
                    text: "Instant order processing with automated bots",
                  },
                  {
                    id: "safe",
                    icon: <Shield className="h-4 w-4" />,
                    text: "100% safe — no account bans, ever",
                  },
                  {
                    id: "credits",
                    icon: <Star className="h-4 w-4" />,
                    text: "Credits system — earn and spend on any service",
                  },
                  {
                    id: "customers",
                    icon: <Trophy className="h-4 w-4" />,
                    text: "50,000+ satisfied customers worldwide",
                  },
                ].map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3"
                    data-ocid={`home.trust_item.${i + 1}`}
                  >
                    <div className="w-8 h-8 rounded-lg gradient-fire flex items-center justify-center text-primary-foreground shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">
                      {item.text}
                    </p>
                  </motion.div>
                ))}

                <Button
                  size="sm"
                  onClick={() =>
                    document
                      .getElementById("services")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                  variant="outline"
                  className="mt-2 w-fit border-primary/40 text-primary hover:bg-primary/10 font-display font-bold text-xs tracking-widest uppercase transition-smooth"
                  data-ocid="home.trust_cta_button"
                >
                  See All Services
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
