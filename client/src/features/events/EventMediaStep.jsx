import { Controller, useFormContext } from 'react-hook-form';
import { ImageUpload } from '../../components/ImageUpload';
import { Input } from '../../components/Input';
import { GalleryInput } from './GalleryInput';

export function EventMediaStep() {
  const { control, register, formState: { errors } } = useFormContext();

  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Controller
          name="bannerUrl"
          control={control}
          render={({ field }) => (
            <ImageUpload label="Event banner" hint="Wide image, e.g. 1600 x 600" value={field.value} onChange={field.onChange} />
          )}
        />
        <Controller
          name="logoUrl"
          control={control}
          render={({ field }) => (
            <ImageUpload label="Event logo" hint="Square image works best" value={field.value} onChange={field.onChange} />
          )}
        />
      </div>
      <Controller
        name="galleryUrls"
        control={control}
        render={({ field }) => <GalleryInput value={field.value} onChange={field.onChange} error={errors.galleryUrls?.message} />}
      />
      <Input
        label="Promotional video link"
        type="url"
        placeholder="https://www.youtube.com/watch?v=..."
        hint="Optional. YouTube links are embedded on the event page."
        error={errors.promoVideoUrl?.message}
        {...register('promoVideoUrl')}
      />
    </div>
  );
}
