import Link from 'next/link';

export const faq = [
  {
    question: 'Daha önce hiç paddle board yapmadım, zor mu?',
    answer:
      'Kesinlikle hayır! Paddle board (SUP) öğrenmesi en kolay su sporlarından biridir. Kısa bir bilgilendirme ile rahatlıkla kullanabilirsiniz.',
  },
  {
    question: 'Kiralama ücreti ne kadar?',
    answer: (
      <>
        Fiyatlar teslimat bölgesine ve modele göre değişiklik
        gösterebilmektedir. Güncel fiyatlar için{' '}
        <Link href="/iletisim">iletişim kanallarımızdan</Link> bize
        ulaşabilirsiniz.
      </>
    ),
  },
  {
    question: 'Çocukların kullanımına uygun mu?',
    answer:
      'Ebeveyn gözetiminde ve uygun ekipmanlar ile rahatlıkla kullanabilirler.',
  },
  {
    question: 'Fiyatlara ekipman dahil mi?',
    answer:
      'Fiyatlarımıza şişirilebilir premium paddle board, karbon kürek, yüksek basınçlı el pompası, güvenlik tasması (leash), can yeleği ve taşıma çantası dahildir.',
  },
  {
    question: 'Kiraladığım ekipmanı kendim taşıyabilir miyim?',
    answer:
      'Evet, boardlarımız şişirilebilir (inflatable) modeldir. Havası inik halde özel sırt çantasında teslim edilir. Standart bir binek aracın bagajına rahatlıkla sığar ve istediğiniz koya kolayca taşıyabilirsiniz.',
  },
  {
    question: 'Can yeleği de veriliyor mu?',
    answer:
      'Evet. Güvenliğiniz için can yeleği ücretsiz olarak sağlanmaktadır.',
  },
  {
    question: 'Teslimat yapıyor musunuz?',
    answer:
      'Lokasyona göre adrese teslimat ve gel al hizmetimiz bulunmaktadır.',
  },
  {
    question: "İki kişi aynı board'u kullanabilir mi?",
    answer: 'Modele göre değişkenlik göstermektedir.',
  },
];
