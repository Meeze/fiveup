import { TestBed } from '@angular/core/testing';
import { it, expect } from 'vitest';
import { GalleryComponent } from './gallery.component';

it('keeps the active slide in range when a page replaces the gallery input', () => {
  const fixture = TestBed.createComponent(GalleryComponent);
  const component = fixture.componentInstance;
  const slides = ['a', 'b'].map((title) => ({ src: title + '.webp', alt: title, title }));
  fixture.componentRef.setInput('slides', slides);
  fixture.detectChanges();
  component.move(1);
  expect(component.current()).toEqual(slides[1]);
  fixture.componentRef.setInput('slides', slides.slice(0, 1));
  fixture.detectChanges();
  expect(component.current()).toEqual(slides[0]);
  fixture.componentRef.setInput('slides', []);
  fixture.detectChanges();
  expect(component.current()).toBeUndefined();
  expect(fixture.nativeElement.querySelector('.gallery')).toBeNull();
});
