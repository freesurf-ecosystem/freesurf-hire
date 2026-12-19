import Document, { DocumentContext, Head, Html, Main, NextScript } from 'next/document';

// Sets <html lang> per page: Spanish pages live under /es/, everything else is English.
type Props = { lang: string };

export default class MyDocument extends Document<Props> {
  static async getInitialProps(ctx: DocumentContext) {
    const initial = await Document.getInitialProps(ctx);
    const lang = ctx.pathname === '/es' || ctx.pathname.startsWith('/es/') ? 'es' : 'en';
    return { ...initial, lang };
  }

  render() {
    return (
      <Html lang={this.props.lang}>
        <Head />
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
