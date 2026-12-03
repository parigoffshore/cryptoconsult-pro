import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (typeof body?.website_hp === 'string' && body.website_hp.trim().length > 0) {
      return NextResponse.json({ success: true });
    }
    const {
      name = 'Investisseur',
      email,
      phone = '',
      profile = 'Explorateur',
      capitalRange = '5 000 à 25 000 €',
      horizon = '1 à 3 ans',
      objective = 'Accumulation patrimoniale',
      priorityNeed = '',
      raw_answers,
      skipExecutiveWebhook = false
    } = body;

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return NextResponse.json({ error: 'Email invalide' }, { status: 400 });
    }

    const safeName = String(name || 'Investisseur').trim();
    const safeEmail = email.trim();
    const safePhone = String(phone || '').trim();
    const safeProfile = String(profile || 'Explorateur').trim();
    const safeCapitalRange = String(capitalRange || '5 000 à 25 000 €').trim();
    const safeHorizon = String(horizon || '1 à 3 ans').trim();
    const safeObjective = String(objective || 'Accumulation patrimoniale').trim();
    const safePriorityNeed = String(priorityNeed || '').trim();
    const safeRawAnswers =
      raw_answers && typeof raw_answers === 'object'
        ? raw_answers
        : {
            profile: safeProfile,
            capitalRange: safeCapitalRange,
            horizon: safeHorizon,
            objective: safeObjective,
            priorityNeed: safePriorityNeed,
            phone: safePhone
          };

    const tasks: Promise<void>[] = [];

    // 1. Synchronisation avec Brevo (attributs enrichis)
    const brevoKey = process.env.BREVO_API_KEY;
    if (brevoKey) {
      tasks.push(
        (async () => {
          try {
            await fetch('https://api.brevo.com/v3/contacts', {
              method: 'POST',
              headers: {
                'api-key': brevoKey,
                'Content-Type': 'application/json',
                Accept: 'application/json'
              },
              signal: AbortSignal.timeout(5000),
              body: JSON.stringify({
                email: safeEmail,
                updateEnabled: true,
                attributes: {
                  PRENOM: safeName,
                  NOM: safeName,
                  PROFIL: safeProfile,
                  PROFIL_CRYPTO: safeProfile,
                  CAPITAL_TRANCHE: safeCapitalRange,
                  HORIZON: safeHorizon,
                  SMS: safePhone || undefined
                }
              })
            });
          } catch (e) {
            console.error('[Brevo Simulateur] Erreur:', e);
          }
        })()
      );
    }

    // 2. Relais serveur vers le CRM du Dashboard (admin.cryptoconsult.me/api/crm)
    tasks.push(
      (async () => {
        try {
          const crmUrl = process.env.CRM_WEBHOOK_URL || 'https://admin.cryptoconsult.me/api/crm';
          await fetch(crmUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: AbortSignal.timeout(5000),
            body: JSON.stringify({
              name: safeName,
              email: safeEmail,
              phone: safePhone,
              source: 'Simulateur cryptoconsult.me',
              investorProfile: safeProfile,
              capitalRange: safeCapitalRange,
              holdings: `Objectif : ${safeObjective} | Horizon : ${safeHorizon}`,
              notes: `Priorité : ${safePriorityNeed}`
            })
          });
        } catch (_) {}
      })()
    );

    // 3. Relais serveur sécurisé vers le Comité Exécutif (admin.cryptoconsult.me/api/executive/leads/ingest)
    const executiveSecret = process.env.EXECUTIVE_WEBHOOK_SECRET;
    if (executiveSecret && !skipExecutiveWebhook) {
      tasks.push(
        (async () => {
          try {
            const executiveUrl =
              process.env.EXECUTIVE_WEBHOOK_URL ||
              'https://admin.cryptoconsult.me/api/executive/leads/ingest';
            await fetch(executiveUrl, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-cc-webhook-secret': executiveSecret
              },
              signal: AbortSignal.timeout(5000),
              body: JSON.stringify({
                full_name: safeName,
                email: safeEmail,
                source: 'Simulateur',
                declared_capital_tier: safeCapitalRange,
                horizon: safeHorizon,
                risk_profile: safeProfile,
                main_pain_point: safePriorityNeed || safeObjective,
                raw_answers: safeRawAnswers
              })
            });
          } catch (_) {}
        })()
      );
    }

    await Promise.allSettled(tasks);

    return NextResponse.json({ success: true, profile: safeProfile });
  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Erreur serveur' }, { status: 500 });
  }
}
