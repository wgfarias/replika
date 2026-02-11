# Hero Section - Vídeo do YouTube de Fundo

## Como trocar o vídeo

O hero da landing page usa um vídeo do YouTube como fundo. Para trocar o vídeo:

### 1. Pegue o ID do vídeo do YouTube

Exemplo: se a URL for `https://www.youtube.com/watch?v=dQw4w9WgXcQ`

O ID é: **dQw4w9WgXcQ**

### 2. Atualize no código

Abra `src/app/page.tsx` e localize a linha:

```tsx
<YoutubeBackground videoId="dQw4w9WgXcQ" />
```

Substitua pelo ID do seu vídeo:

```tsx
<YoutubeBackground videoId="SEU_VIDEO_ID" />
```

### Recomendações de vídeo

Para melhor resultado visual:

- Use vídeos em alta qualidade (1080p ou 4K)
- Vídeos com movimento suave funcionam melhor
- Evite vídeos com muito texto
- Prefira vídeos com cores que complementem o tema

### Exemplos de vídeos públicos para testes

- Vídeo abstrato: `jfKfPfyJRdk`
- Natureza: `EngW7tLk6R8`
- Tecnologia: `9bZkp7q19f0`

## Como funciona

O componente `YoutubeBackground` usa um iframe do YouTube com parâmetros especiais:

- `autoplay=1` - inicia automaticamente
- `mute=1` - sem som
- `loop=1` - reproduz em loop
- `controls=0` - sem controles
- `playlist=${videoId}` - necessário para o loop funcionar

O overlay escuro (50% de opacidade) garante legibilidade do texto sobre o vídeo.
