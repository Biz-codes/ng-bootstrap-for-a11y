import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgbTooltip } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-toolbar',
  imports: [NgbTooltip],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './toolbar.html',
})
export class ToolbarComponent {}
