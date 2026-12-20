'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const LottiePlayer = dynamic(() => import('lottie-react').then((m) => m.Lottie), { ssr: false });

function createDownloadLottie(rgbColor: [number, number, number]) {
  const [r, g, b] = rgbColor;
  return {
    v: '5.7.4',
    fr: 30,
    ip: 0,
    op: 60,
    w: 64,
    h: 64,
    nm: 'DownloadPulse',
    ddd: 0,
    assets: [],
    layers: [
      {
        ddd: 0,
        ind: 1,
        ty: 4,
        nm: 'Arrow',
        sr: 1,
        ks: {
          o: { a: 0, k: 100 },
          r: { a: 0, k: 0 },
          p: {
            a: 1,
            k: [
              { i: { x: 0.42, y: 1 }, o: { x: 0.58, y: 0 }, t: 0, s: [32, 26, 0] },
              { i: { x: 0.42, y: 1 }, o: { x: 0.58, y: 0 }, t: 30, s: [32, 33, 0] },
              { t: 60, s: [32, 26, 0] }
            ]
          },
          a: { a: 0, k: [0, 0, 0] },
          s: { a: 0, k: [100, 100, 100] }
        },
        ao: 0,
        shapes: [
          {
            ty: 'gr',
            it: [
              {
                ty: 'sh',
                ks: {
                  a: 0,
                  k: {
                    i: [[0, 0], [0, 0]],
                    o: [[0, 0], [0, 0]],
                    v: [[0, -10], [0, 6]],
                    c: false
                  }
                }
              },
              {
                ty: 'sh',
                ks: {
                  a: 0,
                  k: {
                    i: [[0, 0], [0, 0], [0, 0]],
                    o: [[0, 0], [0, 0], [0, 0]],
                    v: [[-7, -1], [0, 6], [7, -1]],
                    c: false
                  }
                }
              },
              {
                ty: 'st',
                c: { a: 0, k: [r, g, b, 1] },
                o: { a: 0, k: 100 },
                w: { a: 0, k: 4 },
                lc: 2,
                lj: 2
              },
              {
                ty: 'tr',
                p: { a: 0, k: [0, 0] },
                a: { a: 0, k: [0, 0] },
                s: { a: 0, k: [100, 100] },
                r: { a: 0, k: 0 },
                o: { a: 0, k: 100 }
              }
            ]
          }
        ],
        ip: 0,
        op: 60,
        st: 0
      },
      {
        ddd: 0,
        ind: 2,
        ty: 4,
        nm: 'Tray',
        sr: 1,
        ks: {
          o: { a: 0, k: 100 },
          r: { a: 0, k: 0 },
          p: { a: 0, k: [32, 44, 0] },
          a: { a: 0, k: [0, 0, 0] },
          s: { a: 0, k: [100, 100, 100] }
        },
        ao: 0,
        shapes: [
          {
            ty: 'gr',
            it: [
              {
                ty: 'sh',
                ks: {
                  a: 0,
                  k: {
                    i: [[0, 0], [0, 0], [0, 0], [0, 0]],
                    o: [[0, 0], [0, 0], [0, 0], [0, 0]],
                    v: [[-12, -3], [-12, 3], [12, 3], [12, -3]],
                    c: false
                  }
                }
              },
              {
                ty: 'st',
                c: { a: 0, k: [0.96, 0.96, 0.97, 0.9] },
                o: { a: 0, k: 100 },
                w: { a: 0, k: 3.5 },
                lc: 2,
                lj: 2
              },
              {
                ty: 'tr',
                p: { a: 0, k: [0, 0] },
                a: { a: 0, k: [0, 0] },
                s: { a: 0, k: [100, 100] },
                r: { a: 0, k: 0 },
                o: { a: 0, k: 100 }
              }
            ]
          }
        ],
        ip: 0,
        op: 60,
        st: 0
      },
      {
        ddd: 0,
        ind: 3,
        ty: 4,
        nm: 'RingPulse',
        sr: 1,
        ks: {
          o: {
            a: 1,
            k: [
              { i: { x: 0.42, y: 1 }, o: { x: 0.58, y: 0 }, t: 0, s: [45] },
              { i: { x: 0.42, y: 1 }, o: { x: 0.58, y: 0 }, t: 30, s: [90] },
              { t: 60, s: [45] }
            ]
          },
          r: { a: 0, k: 0 },
          p: { a: 0, k: [32, 32, 0] },
          a: { a: 0, k: [0, 0, 0] },
          s: {
            a: 1,
            k: [
              { i: { x: [0.42], y: [1] }, o: { x: [0.58], y: [0] }, t: 0, s: [92, 92, 100] },
              { i: { x: [0.42], y: [1] }, o: { x: [0.58], y: [0] }, t: 30, s: [104, 104, 100] },
              { t: 60, s: [92, 92, 100] }
            ]
          }
        },
        ao: 0,
        shapes: [
          {
            ty: 'gr',
            it: [
              { ty: 'el', p: { a: 0, k: [0, 0] }, s: { a: 0, k: [52, 52] } },
              {
                ty: 'st',
                c: { a: 0, k: [r, g, b, 1] },
                o: { a: 0, k: 100 },
                w: { a: 0, k: 2 }
              },
              {
                ty: 'fl',
                c: { a: 0, k: [r, g, b, 0.12] },
                o: { a: 0, k: 100 }
              },
              {
                ty: 'tr',
                p: { a: 0, k: [0, 0] },
                a: { a: 0, k: [0, 0] },
                s: { a: 0, k: [100, 100] },
                r: { a: 0, k: 0 },
                o: { a: 0, k: 100 }
              }
            ]
          }
        ],
        ip: 0,
        op: 60,
        st: 0
      }
    ]
  };
}

const IOS_LOTTIE = createDownloadLottie([0.83, 0.69, 0.39]); // Gold #D4AF63
const ANDROID_LOTTIE = createDownloadLottie([0.96, 0.48, 0.22]); // Orange #F47B38

export function StoreDownloadCards() {
  const [urls, setUrls] = useState({
    appStoreUrl: 'https://apps.apple.com',
    playStoreUrl: 'https://play.google.com'
  });

  useEffect(() => {
    const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';
    fetch(`${api}/web/highlights`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.website) {
          setUrls({
            appStoreUrl: d.website.appStoreUrl || 'https://apps.apple.com',
            playStoreUrl: d.website.playStoreUrl || 'https://play.google.com'
          });
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="grid-2" style={{ marginBottom: 28 }}>
      <div className="download-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <div>
            <span className="badge badge-gold">Apple Ecosystem</span>
            <h3 style={{ margin: '10px 0 6px', color: '#FFFFFF', fontSize: 21 }}>App Store (iPhone & iPad)</h3>
          </div>
          <div style={{ width: 56, height: 56, flexShrink: 0 }} aria-hidden="true">
            <LottiePlayer src={IOS_LOTTIE} autoplay loop style={{ width: 56, height: 56 }} />
          </div>
        </div>
        <p style={{ color: '#B4C5CF', fontSize: 14.5, margin: '0 0 18px' }}>
          Adaptive phone & iPad master-detail navigation, Sign in with Apple, and Apple In-App Purchase.
        </p>
        <a
          href={urls.appStoreUrl}
          target="_blank"
          rel="noreferrer"
          className="store-badge-link"
          aria-label="Download on the App Store"
        >
          <img
            src="/images/badge-app-store.png"
            alt="Download on the App Store"
            className="store-badge-img"
          />
        </a>
      </div>

      <div className="download-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <div>
            <span className="badge">Android Ecosystem</span>
            <h3 style={{ margin: '10px 0 6px', color: '#FFFFFF', fontSize: 21 }}>Google Play Store</h3>
          </div>
          <div style={{ width: 56, height: 56, flexShrink: 0 }} aria-hidden="true">
            <LottiePlayer src={ANDROID_LOTTIE} autoplay loop style={{ width: 56, height: 56 }} />
          </div>
        </div>
        <p style={{ color: '#B4C5CF', fontSize: 14.5, margin: '0 0 18px' }}>
          Material 3 Expressive design, Google One-Tap Sign-In, Phone OTP, and Google Play Billing.
        </p>
        <a
          href={urls.playStoreUrl}
          target="_blank"
          rel="noreferrer"
          className="store-badge-link"
          aria-label="Get it on Google Play"
        >
          <img
            src="/images/badge-google-play.png"
            alt="Get it on Google Play"
            className="store-badge-img"
          />
        </a>
      </div>
    </div>
  );
}
