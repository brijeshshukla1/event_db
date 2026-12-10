import { Controller, useFormContext, useWatch } from 'react-hook-form';
import { Input } from '../../components/Input';
import { GalleryInput } from './GalleryInput';
import { MediaDropzone } from './MediaDropzone';

function initials(name) {
  const letters = name.trim().split(/\s+/).slice(0, 2).map((word) => word.charAt(0));
  return letters.join('').toUpperCase() || 'EV';
}

export function EventMediaStep() {
  const { control, register, formState: { errors } } = useFormContext();
  const name = useWatch({ control, name: 'name' });

  return (
    <>
      <div className="grid grid-cols-[3fr_1fr] gap-3.5">
        <Controller
          name="bannerUrl"
          control={control}
          render={({ field }) => (
            <MediaDropzone
              label="Event banner"
              value={field.value}
              onChange={field.onChange}
              aspectClassName="aspect-[3/1]"
              emptyContent={
                <>
                  <span className="text-sm font-medium">
                    Drop a banner, or <span className="underline">browse</span>
                  </span>
                  <span className="text-xs text-muted">Wide image, e.g. 1600 x 600 · JPG, PNG, WebP up to 2 MB</span>
                </>
              }
            />
          )}
        />
        <Controller
          name="logoUrl"
          control={control}
          render={({ field }) => (
            <MediaDropzone
              label="Event logo"
              hint="Square works best"
              value={field.value}
              onChange={field.onChange}
              aspectClassName="aspect-square"
              emptyContent={
                <>
                  <span className="font-display text-[26px] text-muted">{initials(name)}</span>
                  <span className="text-xs underline">Upload</span>
                </>
              }
            />
          )}
        />
      </div>
      <Controller
        name="galleryUrls"
        control={control}
        render={({ field }) => <GalleryInput value={field.value} onChange={field.onChange} error={errors.galleryUrls?.message} />}
      />
      <Input
        label="Promotional video link (optional)"
        type="url"
        placeholder="https://www.youtube.com/watch?v=..."
        className="font-mono"
        hint="YouTube links are embedded on the event page."
        error={errors.promoVideoUrl?.message}
        {...register('promoVideoUrl')}
      />
    </>
  );
}
