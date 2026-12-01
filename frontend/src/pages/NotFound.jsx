import { Link } from 'react-router-dom';
import { t } from '../lib/i18n';
import { Empty } from '../components/ui';
export default function NotFound() {
  return <div className="container-x pt-10"><Empty icon="🍕" title={t("Sahifa topilmadi (404)")} text={t("Bu sahifa mavjud emas yoki o'chirilgan.")} action={<Link to="/" className="btn-primary">{t("Bosh sahifa")}</Link>} /></div>;
}
