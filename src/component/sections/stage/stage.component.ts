import { IMAGE_LOADER, NgOptimizedImage, type ImageLoaderConfig } from '@angular/common';
import { Component, input } from '@angular/core';
import type { StageContent } from '../../content';
import { ButtonComponent } from '../../standalone/button/button.component';

@Component({
  selector: 'app-stage',
  standalone: true,
  imports: [ButtonComponent, NgOptimizedImage],
  providers: [
    {
      provide: IMAGE_LOADER,
      useValue: ({ src, width, loaderParams }: ImageLoaderConfig) =>
        width === 960 ? (loaderParams?.['mobileImage'] ?? src) : src,
    },
  ],
  templateUrl: './stage.component.html',
  styleUrl: './stage.component.scss',
})
export class StageComponent {
  readonly content = input.required<StageContent>();
}
