import { ReplayReviewComponent } from '../component/sections/replay-review/replay-review.component';
import { IconComponent } from '../component/standalone/icon/icon.component';
import { Component } from '@angular/core';
import { FaqComponent } from '../component/sections/faq/faq.component';
import { FeedComponent } from '../component/sections/feed/feed.component';
import { FeedbackComponent } from '../component/sections/feedback/feedback.component';
import { InfoTextComponent } from '../component/sections/info-text/info-text.component';
import { SocialCounterComponent } from '../component/sections/social-counter/social-counter.component';
import { StageComponent } from '../component/sections/stage/stage.component';
import { DialogComponent } from '../component/standalone/dialog/dialog.component';
import { FooterComponent } from '../component/standalone/footer/footer.component';
import { NavComponent } from '../component/standalone/nav/nav.component';
import { createHomeContent } from './home.content';
import { siteConfig } from './site.config';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    DialogComponent,
    ReplayReviewComponent,
    IconComponent,
    FaqComponent,
    FeedComponent,
    FeedbackComponent,
    FooterComponent,
    InfoTextComponent,
    NavComponent,
    SocialCounterComponent,
    StageComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  readonly home = createHomeContent(siteConfig);
}
