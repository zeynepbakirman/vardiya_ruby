// src/app/page.jsx (Vardiya Sistemi İçin Düzeltilmiş ve Eksiksiz Kod)

import { revalidatePath } from 'next/cache';

/* ================================================
   BÖLÜM 1: BACKEND İLE KONUŞACAK FONKSİYONLAR
   ================================================ */

// TÜM VARDİYALARI GETİR (Endpoint /shifts)
async function getShifts() {
    // ENDPOINT DÜZELTİLDİ: /shifts
    const res = await fetch('http://localhost:3000/shifts', { cache: 'no-store' });
    if (!res.ok) {
        // Hatanın kaynağı Rails sunucusu (500) ise bu mesajı gösterir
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
        // Fonksiyon doğru çağrıldı
        shifts = await getShifts();
    } catch (err) {
        error = err.message;
    }

    // 1. OLUŞTURMA FONKSİYONU (Eksikti, Eklendi)
    async function createShift(formData) {
        'use server';
        const title = formData.get('title');
        const content = formData.get('content');
        const userId = 1; // Varsayılan User/Employee ID

        await fetch('http://localhost:3000/shifts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                shift: { // Body: "shift"
                    title: title,
                    content: content,
                    user_id: userId
                }
            }),
        });
        revalidatePath('/');
    }

    // 2. SİLME FONKSİYONU (Eksikti, Eklendi)
    async function deleteShift(formData) {
        'use server';
        const shiftId = formData.get('shiftId'); // shiftId alınıyor

        await fetch(`http://localhost:3000/shifts/${shiftId}`, { // Endpoint doğru
            method: 'DELETE',
        });
        revalidatePath('/');
    }


    return (
        // Tailwind sınıfları bırakıldı, ancak içerik Vardiya temasına göre düzeltildi
        <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-4xl mx-auto">

                {/* YENİ VARDİYA OLUŞTURMA FORMU */}
                <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
                    🗓️ Yeni Vardiya Kaydı
                </h1>
                <form action={createShift} className="mb-8 p-6 bg-white shadow-lg rounded-lg">
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Başlık (Örn: Sabah Vardiyası):</label>
                        <input type="text" name="title" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight" />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2">Detaylar:</label>
                        <textarea name="content" className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight" />
                    </div>
                    <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        Vardiya Oluştur
                    </button>
                </form>


                <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
                    📊 Vardiya Listesi
                </h1>

                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                        {error}
                    </div>
                )}

                {shifts.length === 0 && !error && (
                    <p className="text-center text-gray-600">Henüz kayıtlı vardiya yok.</p>
                )}

                <div className="grid gap-6 md:grid-cols-2">
                    {/* DÜZELTİLDİ: 'shifts' döngüsü ve 'shift' objesi kullanılıyor */}
                    {shifts.map((shift) => (
                        <div key={shift.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                            <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                                {shift.title}
                            </h2>
                            <p className="text-gray-600 mb-4">
                                {shift.content}
                            </p>
                            <div className="text-sm text-gray-500 space-y-1">
                                <p>📅 Oluşturulma: {new Date(shift.created_at).toLocaleDateString('tr-TR')}</p>
                                <p>👤 User ID (Çalışan): {shift.user_id}</p>
                            </div>

                            {/* SİLME FORMU */}
                            <form action={deleteShift} className="mt-4">
                                <input type="hidden" name="shiftId" value={shift.id} />
                                <button type="submit" className="text-red-500 hover:text-red-700 font-bold">
                                    Sil
                                </button>
                            </form>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}