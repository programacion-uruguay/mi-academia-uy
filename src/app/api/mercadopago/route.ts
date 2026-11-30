import { NextResponse } from 'next/server';
import { MercadoPagoConfig, Preference } from 'mercadopago';

export async function POST(request: Request) {
  try {
    const { title, priceUyu, slug } = await request.json();
    const accessToken = process.env.MP_ACCESS_TOKEN;

    if (!accessToken || accessToken.includes('tu-token')) {
      return NextResponse.json({
        mode: 'demo',
        message: 'Falta configurar MP_ACCESS_TOKEN en .env.local',
      });
    }

    const client = new MercadoPagoConfig({ accessToken });
    const preference = new Preference(client);
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    const result = await preference.create({
      body: {
        items: [
          {
            id: slug,
            title,
            quantity: 1,
            unit_price: Number(priceUyu),
            currency_id: 'UYU',
          },
        ],
        back_urls: {
          success: `${appUrl}/curso/${slug}?pago=exitoso`,
          failure: `${appUrl}/curso/${slug}?pago=error`,
          pending: `${appUrl}/curso/${slug}?pago=pendiente`,
        },
        auto_return: 'approved',
      },
    });

    return NextResponse.json({ init_point: result.init_point });
  } catch (error) {
    console.error('Error Mercado Pago:', error);
    return NextResponse.json({ error: 'No se pudo generar el pago' }, { status: 500 });
  }
}
