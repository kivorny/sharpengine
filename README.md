# Sharp Engine - site

Site público da Sharp Engine: https://kivorny.github.io/sharpengine/

## Plugins

O catálogo é o arquivo `plugins.json` na raiz. Para adicionar um plugin,
acrescente um item à lista `plugins`:

```json
{
  "id": "meu-plugin",
  "name": "Meu Plugin",
  "description": "O que ele faz, em uma frase.",
  "category": "2D",
  "version": "0.1.0",
  "downloadUrl": ""
}
```

- `id`: único, vira o link `plugins/plugin/?id=meu-plugin`
- `category`: `2D`, `3D` ou `Ferramentas`
- `downloadUrl`: link do arquivo; vazio mostra "Em breve"

A página de Plugins, a página de detalhe e a aba Plugins da Engine leem
esse arquivo. Não é preciso criar página nova para um plugin novo.
