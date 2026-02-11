"use client";

import { useState, useEffect } from "react";
import { useThemeColors } from "triad-ui";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Link from "next/link";
import YoutubeBackground from "./components/YoutubeBackground";

const menuItems = [
  { label: "Sobre", href: "#sobre" },
  { label: "Preços", href: "#precos" },
  {
    label: "Serviços",
    href: "#servicos",
    submenu: [
      { label: "Réplica One", desc: "Vídeos 1-para-1" },
      { label: "Réplica Moments", desc: "Aniversários, datas especiais" },
      { label: "Réplica Sales", desc: "Vendas personalizadas" },
      { label: "Réplica Onboard", desc: "Boas-vindas de clientes" },
      { label: "Réplica Recover", desc: "Reativação de leads" },
    ],
  },
  { label: "Outros", href: "#outros" },
];

export default function LandingPage() {
  const colors = useThemeColors();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      const scrollPosition = window.scrollY;

      // Quando rolar mais que a altura do hero (100vh)
      setIsScrolled(scrollPosition > heroHeight);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Box sx={{ position: "relative" }}>
      {/* Header */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: isScrolled ? "rgba(0, 0, 0, 0.8)" : "transparent",
          backdropFilter: isScrolled ? "blur(10px)" : "none",
          borderBottom: isScrolled ? `1px solid ${colors.border}` : "none",
          transition: "all 0.3s ease",
        }}
      >
        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              display: "flex",
              justifyContent: "space-between",
              minHeight: "72px",
            }}
          >
            {/* Logo */}
            <Typography
              variant="h5"
              sx={{
                fontFamily: "var(--font-figtree)",
                fontWeight: 100,
                color: colors.text.primary,
                letterSpacing: "-0.5px",
              }}
            >
              Réplica
            </Typography>

            {/* Menu */}
            <Box
              sx={{
                display: { xs: "none", md: "flex" },
                gap: 4,
                alignItems: "center",
              }}
            >
              {menuItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href || "#"}
                  style={{ textDecoration: "none" }}
                >
                  <Typography
                    sx={{
                      color: colors.text.secondary,
                      fontWeight: 500,
                      fontSize: "15px",
                      transition: "color 0.2s",
                      "&:hover": {
                        color: colors.text.primary,
                      },
                      cursor: "pointer",
                    }}
                  >
                    {item.label}
                  </Typography>
                </Link>
              ))}
            </Box>

            {/* Botão Login */}
            <Link href="/login" style={{ textDecoration: "none" }}>
              <Button
                variant="outlined"
                sx={{
                  fontFamily: "var(--font-figtree)",
                  borderColor: colors.border,
                  color: colors.text.primary,
                  px: 3,
                  py: 1,
                  fontWeight: 600,
                  borderRadius: "8px",
                  "&:hover": {
                    borderColor: colors.accent.main,
                    bgcolor: "rgba(255, 255, 255, 0.05)",
                  },
                }}
              >
                Login
              </Button>
            </Link>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Hero Section */}
      <Box
        component="section"
        sx={{
          position: "relative",
          height: "100svh",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          overflow: "hidden",
          pb: 8,
        }}
      >
        {/* Vídeo do YouTube de fundo */}
        <YoutubeBackground videoId="xYcgQMxQwmk" />

        {/* Overlay escuro */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            bgcolor: "rgba(0, 0, 0, 0.5)",
            zIndex: -1,
          }}
        />

        {/* Conteúdo do Hero */}
        <Container maxWidth="lg">
          <Box
            sx={{
              textAlign: "center",
              color: "white",
              px: 2,
            }}
          >
            <Typography
              variant="h1"
              sx={{
                fontFamily: "var(--font-figtree)",
                fontSize: { xs: "2.5rem", md: "4rem", lg: "4rem" },
                fontWeight: 400,
                mb: 3,
                letterSpacing: "-2px",
                textShadow: "0 4px 20px rgba(0,0,0,0.5)",
              }}
            >
              Vídeos que conversam com <b>cada pessoa</b>
            </Typography>

            <Typography
              variant="h5"
              sx={{
                fontSize: { xs: "1.1rem", md: "1.5rem" },
                fontWeight: 300,
                mb: 5,
                color: "rgba(255, 255, 255, 0.9)",
                maxWidth: "1700px",
                mx: "auto",
                textShadow: "0 2px 10px rgba(0,0,0,0.5)",
              }}
            >
              Crie experiências únicas com vídeos ultra-realistas e
              personalizados para cada cliente
            </Typography>

            {/* Botão hero: borda em gradiente circulando, botão fixo */}
            <Box
              component="span"
              sx={{
                display: "inline-block",
                position: "relative",
                padding: "3px",
                borderRadius: "14px",
                overflow: "hidden",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  inset: 0,
                  borderRadius: "inherit",
                  background:
                    "conic-gradient(#ff6b9d, #c44dff, #00d4ff, #7bff7b, #ffd93d, #ff6b9d)",
                  animation: "heroBorderSpin 3s linear infinite",
                },
                "&::after": {
                  content: '""',
                  position: "absolute",
                  inset: "-4px",
                  borderRadius: "18px",
                  background:
                    "conic-gradient(#ff6b9d, #c44dff, #00d4ff, #7bff7b, #ffd93d, #ff6b9d)",
                  filter: "blur(14px)",
                  opacity: 0.5,
                  zIndex: -1,
                  animation: "heroBorderSpin 3s linear infinite reverse",
                },
                "@keyframes heroBorderSpin": {
                  "100%": { transform: "rotate(360deg)" },
                },
              }}
            >
              <Box
                component="span"
                sx={{
                  position: "relative",
                  zIndex: 1,
                  display: "block",
                  borderRadius: "11px",
                  background: "#000",
                  padding: "2px",
                }}
              >
                <Button
                  variant="contained"
                  size="large"
                  component={Link}
                  href="/login"
                  sx={{
                    fontFamily: "var(--font-figtree)",
                    bgcolor: "#000",
                    color: "#fff",
                    px: 6,
                    py: 2,
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    borderRadius: "9px",
                    textTransform: "none",
                    border: "none",
                    boxShadow: "none",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      bgcolor: "#0a0a0a",
                      transform: "translateY(-2px)",
                      color: "#fff",
                      boxShadow:
                        "0 0 24px rgba(196, 77, 255, 0.5), 0 0 48px rgba(0, 212, 255, 0.25)",
                    },
                  }}
                >
                  Faça a mágica acontecer
                </Button>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Seção Sobre */}
      <Box
        id="sobre"
        component="section"
        sx={{
          py: { xs: 8, md: 12 },
          bgcolor: colors.background.default,
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 8 }}>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "var(--font-figtree)",
                fontSize: { xs: "2rem", md: "3rem" },
                fontWeight: 100,
                mb: 3,
                color: colors.text.primary,
              }}
            >
              Revolucione sua comunicação
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: "1rem", md: "1.2rem" },
                color: colors.text.secondary,
                maxWidth: "800px",
                mx: "auto",
                lineHeight: 1.8,
              }}
            >
              O Réplica usa IA generativa de última geração para criar vídeos
              personalizados em escala. Cada cliente recebe uma experiência
              única, com seu nome, foto e mensagem exclusiva — tudo automatizado
              e ultra-realista.
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: 4,
            }}
          >
            {[
              {
                title: "IA de Ponta",
                desc: "Tecnologia Kling 3 para vídeos ultra-realistas de até 15 segundos",
              },
              {
                title: "Personalização Total",
                desc: "Nome, foto e contexto único para cada destinatário",
              },
              {
                title: "Escala Ilimitada",
                desc: "De 10 a 10.000 vídeos com a mesma qualidade",
              },
            ].map((item, index) => (
              <Box
                key={index}
                sx={{
                  p: 4,
                  bgcolor: colors.background.paper,
                  border: `1px solid ${colors.border}`,
                  borderRadius: "16px",
                  textAlign: "center",
                  transition: "transform 0.3s",
                  "&:hover": {
                    transform: "translateY(-8px)",
                  },
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: "var(--font-figtree)",
                    fontWeight: 600,
                    mb: 2,
                    color: colors.text.primary,
                  }}
                >
                  {item.title}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: colors.text.secondary,
                    lineHeight: 1.6,
                  }}
                >
                  {item.desc}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Seção Serviços */}
      <Box
        id="servicos"
        component="section"
        sx={{
          py: { xs: 8, md: 12 },
          bgcolor: colors.background.paper,
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 8 }}>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "var(--font-figtree)",
                fontSize: { xs: "2rem", md: "3rem" },
                fontWeight: 100,
                mb: 3,
                color: colors.text.primary,
              }}
            >
              Soluções para cada momento
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: "1rem", md: "1.2rem" },
                color: colors.text.secondary,
                maxWidth: "700px",
                mx: "auto",
              }}
            >
              Escolha o produto ideal para sua estratégia
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
              gap: 3,
            }}
          >
            {[
              {
                name: "Réplica One",
                desc: "Vídeos 1-para-1",
                detail:
                  "Crie conexões autênticas com vídeos personalizados individuais",
              },
              {
                name: "Réplica Moments",
                desc: "Aniversários e datas especiais",
                detail: "Celebre cada momento importante com vídeos memoráveis",
              },
              {
                name: "Réplica Sales",
                desc: "Vendas personalizadas",
                detail:
                  "Impulsione conversões com propostas em vídeo exclusivas",
              },
              {
                name: "Réplica Onboard",
                desc: "Boas-vindas de clientes",
                detail:
                  "Encante desde o primeiro contato com vídeos de boas-vindas",
              },
              {
                name: "Réplica Recover",
                desc: "Reativação de leads",
                detail:
                  "Reconquiste clientes inativos com mensagens impactantes",
              },
            ].map((service, index) => (
              <Box
                key={index}
                sx={{
                  p: 5,
                  bgcolor: colors.background.default,
                  border: `1px solid ${colors.border}`,
                  borderRadius: "16px",
                  transition: "all 0.3s",
                  cursor: "pointer",
                  "&:hover": {
                    borderColor: colors.accent.main,
                    transform: "translateY(-4px)",
                    boxShadow: `0 8px 24px ${colors.accent.main}33`,
                  },
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    fontFamily: "var(--font-figtree)",
                    fontWeight: 600,
                    mb: 1,
                    color: colors.text.primary,
                  }}
                >
                  {service.name}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: colors.accent.main,
                    fontWeight: 600,
                    mb: 2,
                  }}
                >
                  {service.desc}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: colors.text.secondary,
                    lineHeight: 1.6,
                  }}
                >
                  {service.detail}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Seção Preços */}
      <Box
        id="precos"
        component="section"
        sx={{
          py: { xs: 8, md: 12 },
          bgcolor: colors.background.default,
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 8 }}>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "var(--font-figtree)",
                fontSize: { xs: "2rem", md: "3rem" },
                fontWeight: 100,
                mb: 3,
                color: colors.text.primary,
              }}
            >
              Preços transparentes
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: "1rem", md: "1.2rem" },
                color: colors.text.secondary,
                maxWidth: "700px",
                mx: "auto",
              }}
            >
              Escolha o plano ideal para seu volume
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
              gap: 4,
              maxWidth: "1000px",
              mx: "auto",
            }}
          >
            {[
              {
                name: "Starter",
                price: "R$ 997",
                period: "/mês",
                videos: "Até 50 vídeos/mês",
                pricePerVideo: "~R$ 19,94/vídeo",
                features: [
                  "Vídeos de 15 segundos",
                  "Personalização básica",
                  "Suporte por email",
                  "Upload via CSV/Excel",
                ],
              },
              {
                name: "Professional",
                price: "R$ 2.997",
                period: "/mês",
                videos: "Até 200 vídeos/mês",
                pricePerVideo: "~R$ 14,99/vídeo",
                features: [
                  "Vídeos de até 15s",
                  "Personalização avançada",
                  "Suporte prioritário",
                  "API de integração",
                  "Relatórios detalhados",
                ],
                highlight: true,
              },
              {
                name: "Enterprise",
                price: "R$ 9.997",
                period: "/mês",
                videos: "Até 1.000 vídeos/mês",
                pricePerVideo: "~R$ 9,99/vídeo",
                features: [
                  "Volume alto com desconto",
                  "Recursos exclusivos",
                  "Suporte dedicado 24/7",
                  "SLA garantido",
                  "Gerente de conta",
                  "Customização de marca",
                ],
              },
            ].map((plan, index) => (
              <Box
                key={index}
                sx={{
                  p: 4,
                  bgcolor: plan.highlight
                    ? colors.accent.main
                    : colors.background.paper,
                  border: plan.highlight
                    ? "none"
                    : `1px solid ${colors.border}`,
                  borderRadius: "16px",
                  textAlign: "center",
                  position: "relative",
                  transform: plan.highlight ? "scale(1.05)" : "none",
                  transition: "transform 0.3s",
                  "&:hover": {
                    transform: plan.highlight ? "scale(1.08)" : "scale(1.03)",
                  },
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: "var(--font-figtree)",
                    fontWeight: 600,
                    mb: 2,
                    color: plan.highlight ? "#000" : colors.text.primary,
                  }}
                >
                  {plan.name}
                </Typography>
                <Typography
                  variant="h3"
                  sx={{
                    fontFamily: "var(--font-figtree)",
                    fontWeight: 100,
                    mb: 0.5,
                    color: plan.highlight ? "#000" : colors.text.primary,
                  }}
                >
                  {plan.price}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    mb: 3,
                    color: plan.highlight
                      ? "rgba(0,0,0,0.7)"
                      : colors.text.secondary,
                  }}
                >
                  {plan.period}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    fontWeight: 600,
                    mb: 1,
                    color: plan.highlight ? "#000" : colors.accent.main,
                  }}
                >
                  {plan.videos}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    mb: 3,
                    fontSize: "0.85rem",
                    color: plan.highlight
                      ? "rgba(0,0,0,0.6)"
                      : colors.text.secondary,
                  }}
                >
                  {plan.pricePerVideo}
                </Typography>
                <Box sx={{ mb: 4 }}>
                  {plan.features.map((feature, i) => (
                    <Typography
                      key={i}
                      variant="body2"
                      sx={{
                        mb: 1.5,
                        color: plan.highlight
                          ? "rgba(0,0,0,0.8)"
                          : colors.text.secondary,
                      }}
                    >
                      ✓ {feature}
                    </Typography>
                  ))}
                </Box>
                <Button
                  variant={plan.highlight ? "contained" : "outlined"}
                  fullWidth
                  sx={{
                    fontFamily: "var(--font-figtree)",
                    bgcolor: plan.highlight ? "#000" : "transparent",
                    color: plan.highlight ? "#fff" : colors.text.primary,
                    borderColor: plan.highlight ? "#000" : colors.border,
                    py: 1.5,
                    fontWeight: 600,
                    "&:hover": {
                      bgcolor: plan.highlight
                        ? "#333"
                        : "rgba(255,255,255,0.05)",
                      borderColor: plan.highlight ? "#333" : colors.accent.main,
                    },
                  }}
                >
                  Começar agora
                </Button>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Seção Comparação de Valor */}
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 12 },
          bgcolor: colors.background.default,
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 8 }}>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "var(--font-figtree)",
                fontSize: { xs: "2rem", md: "3rem" },
                fontWeight: 100,
                mb: 3,
                color: colors.text.primary,
              }}
            >
              Por que Réplica vale a pena?
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: "1rem", md: "1.2rem" },
                color: colors.text.secondary,
                maxWidth: "800px",
                mx: "auto",
                mb: 6,
              }}
            >
              Compare o custo e tempo de produção tradicional vs. Réplica
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" },
              gap: 4,
              maxWidth: "900px",
              mx: "auto",
            }}
          >
            {/* Produção Tradicional */}
            <Box
              sx={{
                p: 5,
                bgcolor: colors.background.paper,
                border: `1px solid ${colors.border}`,
                borderRadius: "16px",
                position: "relative",
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontFamily: "var(--font-figtree)",
                  fontWeight: 600,
                  mb: 3,
                  color: colors.text.secondary,
                }}
              >
                Produção Tradicional
              </Typography>
              <Box sx={{ mb: 3 }}>
                {[
                  "Contratar roteirista: R$ 500-1.500",
                  "Equipe de gravação: R$ 2.000-5.000/dia",
                  "Edição profissional: R$ 800-2.000",
                  "Tempo de produção: 7-15 dias",
                  "Por 50 vídeos: R$ 165.000+",
                ].map((item, i) => (
                  <Typography
                    key={i}
                    variant="body2"
                    sx={{
                      mb: 2,
                      color: colors.text.secondary,
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <Box
                      component="span"
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        bgcolor: colors.text.secondary,
                        opacity: 0.5,
                      }}
                    />
                    {item}
                  </Typography>
                ))}
              </Box>
              <Typography
                variant="h4"
                sx={{
                  fontFamily: "var(--font-figtree)",
                  fontWeight: 100,
                  color: colors.text.primary,
                  mt: 3,
                }}
              >
                ~R$ 3.300/vídeo
              </Typography>
            </Box>

            {/* Réplica */}
            <Box
              sx={{
                p: 5,
                bgcolor: colors.accent.main,
                borderRadius: "16px",
                position: "relative",
                transform: "scale(1.03)",
              }}
            >
              <Typography
                variant="h6"
                sx={{
                  fontFamily: "var(--font-figtree)",
                  fontWeight: 600,
                  mb: 3,
                  color: "#000",
                }}
              >
                Com Réplica
              </Typography>
              <Box sx={{ mb: 3 }}>
                {[
                  "IA cria roteiro automaticamente",
                  "Geração em minutos",
                  "Personalização ilimitada",
                  "Tempo de produção: instantâneo",
                  "Por 50 vídeos: R$ 997/mês",
                ].map((item, i) => (
                  <Typography
                    key={i}
                    variant="body2"
                    sx={{
                      mb: 2,
                      color: "rgba(0,0,0,0.8)",
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      fontWeight: 500,
                    }}
                  >
                    <Box
                      component="span"
                      sx={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        bgcolor: "#000",
                      }}
                    />
                    {item}
                  </Typography>
                ))}
              </Box>
              <Typography
                variant="h4"
                sx={{
                  fontFamily: "var(--font-figtree)",
                  fontWeight: 100,
                  color: "#000",
                  mt: 3,
                }}
              >
                ~R$ 19,94/vídeo
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "rgba(0,0,0,0.7)",
                  fontWeight: 700,
                  mt: 2,
                }}
              >
                Economia de 99,4% por vídeo!
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              mt: 6,
              p: 4,
              bgcolor: colors.background.paper,
              border: `1px solid ${colors.border}`,
              borderRadius: "16px",
              textAlign: "center",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontFamily: "var(--font-figtree)",
                fontWeight: 600,
                mb: 2,
                color: colors.text.primary,
              }}
            >
              💡 Exemplo real
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: colors.text.secondary,
                lineHeight: 1.8,
              }}
            >
              Uma empresa que envia 50 vídeos personalizados por mês economiza{" "}
              <Box
                component="span"
                sx={{ color: colors.accent.main, fontWeight: 700 }}
              >
                R$ 164.003
              </Box>{" "}
              mensais usando Réplica em vez de produção tradicional. Em um ano,
              são{" "}
              <Box
                component="span"
                sx={{ color: colors.accent.main, fontWeight: 700 }}
              >
                quase R$ 2 milhões
              </Box>{" "}
              em economia!
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Seção CTA Final */}
      <Box
        component="section"
        sx={{
          py: { xs: 8, md: 12 },
          bgcolor: colors.background.paper,
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h2"
            sx={{
              fontFamily: "var(--font-figtree)",
              fontSize: { xs: "2rem", md: "3rem" },
              fontWeight: 100,
              mb: 3,
              color: colors.text.primary,
            }}
          >
            Pronto para começar?
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: "1rem", md: "1.2rem" },
              color: colors.text.secondary,
              mb: 5,
            }}
          >
            Crie sua primeira campanha de vídeos personalizados em minutos
          </Typography>
          <Button
            variant="contained"
            size="large"
            sx={{
              fontFamily: "var(--font-figtree)",
              bgcolor: colors.accent.main,
              color: "#000",
              px: 8,
              py: 2.5,
              fontSize: "1.1rem",
              fontWeight: 700,
              borderRadius: "12px",
              textTransform: "none",
              "&:hover": {
                bgcolor: colors.accent.dark,
                transform: "translateY(-2px)",
              },
            }}
          >
            Criar conta grátis
          </Button>
        </Container>
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          py: 6,
          bgcolor: colors.background.default,
          borderTop: `1px solid ${colors.border}`,
        }}
      >
        <Container maxWidth="lg">
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              justifyContent: "space-between",
              alignItems: { xs: "center", md: "flex-start" },
              gap: 4,
            }}
          >
            <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
              <Typography
                variant="h6"
                sx={{
                  fontFamily: "var(--font-figtree)",
                  fontWeight: 700,
                  mb: 1,
                  color: colors.text.primary,
                }}
              >
                Réplica
              </Typography>
              <Typography variant="body2" sx={{ color: colors.text.secondary }}>
                Vídeos personalizados com IA
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                gap: 6,
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: 600,
                    mb: 2,
                    color: colors.text.primary,
                  }}
                >
                  Produto
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                  {["Sobre", "Serviços", "Preços"].map((item) => (
                    <Link
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      style={{ textDecoration: "none" }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          color: colors.text.secondary,
                          "&:hover": { color: colors.text.primary },
                        }}
                      >
                        {item}
                      </Typography>
                    </Link>
                  ))}
                </Box>
              </Box>

              <Box>
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: 600,
                    mb: 2,
                    color: colors.text.primary,
                  }}
                >
                  Suporte
                </Typography>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                  {["Documentação", "API", "Contato"].map((item) => (
                    <Typography
                      key={item}
                      variant="body2"
                      sx={{
                        color: colors.text.secondary,
                        cursor: "pointer",
                        "&:hover": { color: colors.text.primary },
                      }}
                    >
                      {item}
                    </Typography>
                  ))}
                </Box>
              </Box>
            </Box>
          </Box>

          <Box
            sx={{
              mt: 6,
              pt: 4,
              borderTop: `1px solid ${colors.border}`,
              textAlign: "center",
            }}
          >
            <Typography variant="body2" sx={{ color: colors.text.secondary }}>
              © 2026 Réplica. Todos os direitos reservados.
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
