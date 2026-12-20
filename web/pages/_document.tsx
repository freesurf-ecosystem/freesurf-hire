import Document, { DocumentContext, Head, Html, Main, NextScript } from 'next/document';
import { POST_LANGS } from '../src/components/PostSection/i18n';

// Sets <html lang> and dir per page: translated pages live under /<lang>/
// (see POST_LANGS), everything else is English.
type Props = { lang: string; dir: 'ltr' | 'rtl' };

export default class MyDocument extends Document<Props> {
  static async getInitialProps(ctx: DocumentContext) {
    const initial = await Document.getInitialProps(ctx);
    const first = ctx.pathname.split('/')[1];
    const match = POST_LANGS.find((l) => l.code !== 'en' && l.code === first);
    return { ...initial, lang: match?.hreflang ?? 'en', dir: match?.dir ?? 'ltr' };
  }

  render() {
    return (
      <Html lang={this.props.lang} dir={this.props.dir}>
        <Head />
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
