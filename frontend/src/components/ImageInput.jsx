import { api } from '../lib/api';
import { t } from '../lib/i18n';
import { useToast } from '../context/ToastContext';

/** Rasm tanlash: fayl yuklash (/api/admin/upload) yoki https havola */
export default function ImageInput({ value, onChange, wide }) {
  const toast = useToast();
  async function upload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const form = new FormData();
    form.append('image', file);
    try { onChange((await api('/admin/upload', { method: 'POST', form })).url); }
    catch (err) { toast(err.message, 'error'); }
  }
  return (
    <div className="flex items-center gap-3">
      {value
        ? <img src={value} alt="" className={`${wide ? 'h-16 w-28' : 'h-16 w-20'} shrink-0 rounded-xl object-cover`} />
        : <div className={`${wide ? 'h-16 w-28' : 'h-16 w-20'} flex shrink-0 items-center justify-center rounded-xl bg-gray-100 text-2xl`}>🖼️</div>}
      <div className="min-w-0 flex-1 space-y-2">
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload}
          className="block w-full text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-3 file:py-1.5 file:font-medium file:text-brand-700" />
        <input className="input !py-1.5 text-sm" placeholder={t("yoki https://... havola")} value={value || ''} onChange={(e) => onChange(e.target.value)} />
      </div>
    </div>
  );
}
