import nexeraLogo from "../assets/nexeraLogo.webp";
import ayovaLogo from "../assets/ayovaLogo.webp";
import akbankLogo from "../assets/akbankLogo.webp";

const Experiences = () => {
  return (
    <div className="p-4 rounded-3xl border border-blue-300 mt-4">
      <ul className="flex flex-col gap-8">
        <li className="flex items-start gap-4">
          <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
            <img src={nexeraLogo} alt="Nexera Logo" />
          </div>
          <ul className="flex flex-col gap-2 text-sm">
            <p className="font-bold">
              Get Nexera • Technical Product Assistant (CV & QA)
            </p>
            <p>
              • Video mülakatlar için aday tespit ve takip modülünü geliştirdim,
              ADR ile teknik altyapıyı belgeledim.
            </p>
            <p>
              • Çok panelli web tabanlı üründe, ürün ve tasarım odaklı bakış
              açısıyla uçtan uca manuel QA/UX testleri yürüttüm.
            </p>
            <p>
              • Teknik ve ürün ekiplerinin iş akışını tek panoda (Workflow
              Board) topladım.
            </p>
            <p>
              • Şirket içi AI & Cloud Security Guideline dokümanını sıfırdan
              oluşturdum.
            </p>
          </ul>
        </li>
        <li className="flex items-start gap-4">
          <div className="w-20 h-20 overflow-hidden">
            <img src={ayovaLogo} alt="Ayova Logo" />
          </div>
          <ul className="flex flex-col gap-2 text-sm">
            <p className="font-bold">Ayova • Computer Vision & AI Stajyeri</p>
            <p>
              Ham veriden uç cihaza uzanan, gerçek dünya senaryolarına uygun
              uçtan uca bir derin öğrenme hattı tasarladım.
            </p>
            <p>
              Label Studio aracı ile veri etiketleme süreçlerini yönettim ve ML
              Backend bağlantısı kurarak ön etiketleme (pre-labeling)
              işlemlerini otomatize ettim.
            </p>
            <p>
              Python, PyTorch ve Ultralytics (YOLO) ekosistemi kullanarak veri
              analizi, veri kümesi optimizasyonları ve model eğitimi adımlarını
              yürüttüm.
            </p>
          </ul>
        </li>
        <li className="flex items-start gap-4">
          <div className="w-20 h-20 rounded-xl overflow-hidden">
            <img src={akbankLogo} alt="Akbank Logo" />
          </div>
          <ul className="flex flex-col gap-2 text-sm">
            <p className="font-bold">Akbank • Backend Geliştirme Stajyeri</p>
            <p>
              • Geliştirdiğim servisleri test ettim ve API entegrasyon
              süreçlerini Postman ile yürüttüm.
            </p>
            <p>
              • Spring Boot Framework ve Oracle SQL kullanarak tablo bazlı CRUD
              servisleri geliştirdim.
            </p>
            <p>
              • Veri tutarlılığını ve güvenliğini sağlamak amacıyla transaction
              yönetimi mimarisi tasarladım ve uyguladım.
            </p>
          </ul>
        </li>
      </ul>
    </div>
  );
};

export default Experiences;
