// src/app/page.jsx (POSTIT STİLİNDE GÜNCELLENDİ)

import { revalidatePath } from 'next/cache';

// Varsayılan olarak 500ms bekletiyoruz ki görselde aksiyonlar görülsün
const WAIT_DURATION = 500;

/* ================================================
   BÖLÜM 1: BACKEND İLE KONUŞACAK FONKSİYONLAR
   ================================================ */

async function getShifts() {
    const res = await fetch('http://localhost:3000/shifts', { cache: 'no-store' });
    if (!res.ok) {
        throw new Error('Veri çekilemedi. Backend (rails s) çalışıyor mu?');
    }
    return res.json();
}

/* ================================================
   BÖLÜM 2: ANA SAYFA BİLEŞENİ (COMPONENT)
   ================================================ */

export default async function Home() {

    let shifts = [];
    let error = null;

    try {
        shifts = await getShifts();
    } catch (err) {
        error = err.message;
    }

    // 1. OLUŞTURMA FONKSİYONU
    async function createShift(formData) {
        'use server';
        const title = formData.get('title');
        const content = formData.get('content');
        const userId = 1;

        await fetch('http://localhost:3000/shifts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                shift: {
                    title: title,
                    content: content,
                    user_id: userId
                }
            }),
        });
        revalidatePath('/');
    }

    // 2. SİLME FONKSİYONU
    async function deleteShift(formData) {
        'use server';
        const shiftId = formData.get('shiftId');

        await fetch(`http://localhost:3000/shifts/${shiftId}`, {
            method: 'DELETE',
        });
        revalidatePath('/');
    }


    return (
        // Daha sade, post-it sarısı renkler ve gölgeler kullanıldı.
        <div className="min-h-screen bg-gray-100 py-12 px-4">
            <div className="max-w-6xl mx-auto">

                {/* 1. VARDİYA EKLEME ALANI */}
                <h1 className="text-4xl font-extrabold text-gray-800 text-center mb-10">
                    Yeni Vardiya Oluşturma
                </h1>

                <form action={createShift} className="mb-12 p-8 bg-white shadow-xl rounded-xl border border-gray-200">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">

                        {/* Başlık Input */}
                        <div className="col-span-1">
                            <label className="block text-sm font-medium text-gray-700" htmlFor="shift-title">
                                Vardiya Tanımı (Örn: Gece 00:00 - 08:00)
                            </label>
                            <input type="text" name="title" id="shift-title" data-cy="shift-title-input"
                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 border"
                                placeholder="Gündüz/Gece Vardiyası"
                            />
                        </div>

                        {/* Detaylar Input */}
                        <div className="col-span-1">
                            <label className="block text-sm font-medium text-gray-700" htmlFor="shift-content">
                                Gözetmen Notu / Kritik Durumlar
                            </label>
                            <textarea name="content" id="shift-content" data-cy="shift-content-textarea"
                                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 border"
                                rows="1"
                                placeholder="Örn: X makinesi arızalıydı."
                            />
                        </div>

                        {/* Buton */}
                        <div className="col-span-1 md:col-span-1 flex justify-center">
                            <button
                                type="submit"
                                data-cy="create-shift-button"
                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 border border-transparent rounded-lg shadow-md transition duration-300">
                                Kaydı Tamamla
                            </button>
                        </div>
                    </div>
                </form>

                {/* 2. VARDİYA LİSTESİ ALANI */}
                <h2 className="text-3xl font-bold text-gray-700 mb-8 mt-12 text-center">
                    Mevcut Vardiyalar
                </h2>

                {/* Hata ve Boş Liste Mesajları */}
                {error && (<div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded mb-4">{error}</div>)}
                {shifts.length === 0 && !error && (<p className="text-center text-gray-600">Henüz kayıtlı vardiya bulunmamaktadır.</p>)}

                {/* POSTIT KARTLARI */}
                <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    {shifts.map((shift) => (
                        <div key={shift.id} className="transform rotate-1 transition duration-300 hover:rotate-0 hover:shadow-2xl">
                            <div className="bg-yellow-100 p-6 rounded-lg shadow-lg relative h-full flex flex-col justify-between border-t-8 border-yellow-500">

                                {/* Başlık */}
                                <h3 className="text-2xl font-bold text-gray-900 mb-3 underline decoration-indigo-600/50">
                                    {shift.title}
                                </h3>

                                {/* İçerik */}
                                <p className="text-gray-700 mb-4 italic">
                                    "{shift.content}"
                                </p>

                                {/* Meta Bilgileri */}
                                <div className="text-xs text-gray-600 pt-3 border-t border-yellow-300">
                                    <p>📅 Kayıt Tarihi: {new Date(shift.created_at).toLocaleDateString('tr-TR')}</p>
                                    <p>👤 Çalışan ID: {shift.user_id}</p>
                                </div>

                                {/* SİLME BUTONU */}
                                <form action={deleteShift} className="mt-4">
                                    <input type="hidden" name="shiftId" value={shift.id} />
                                    <button type="submit" className="text-red-500 hover:text-red-700 font-bold">
                                        Sil
                                    </button>
                                </form>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}