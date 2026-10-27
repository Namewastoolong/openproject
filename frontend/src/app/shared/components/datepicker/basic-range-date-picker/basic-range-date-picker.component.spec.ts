//-- copyright
// OpenProject is an open source project management software.
// Copyright (C) the OpenProject GmbH
//
// This program is free software; you can redistribute it and/or
// modify it under the terms of the GNU General Public License version 3.
//
// OpenProject is a fork of ChiliProject, which is a fork of Redmine. The copyright follows:
// Copyright (C) 2006-2013 Jean-Philippe Lang
// Copyright (C) 2010-2013 the ChiliProject Team
//
// This program is free software; you can redistribute it and/or
// modify it under the terms of the GNU General Public License
// as published by the Free Software Foundation; either version 2
// of the License, or (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
// See COPYRIGHT and LICENSE files for more details.
//++

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { fireEvent, screen, waitFor } from '@testing-library/dom';
import { DeviceService } from 'core-app/core/browser/device.service';
import { TimezoneService } from 'core-app/core/datetime/timezone.service';
import { I18nService } from 'core-app/core/i18n/i18n.service';
import { OpTooltipDirective } from 'core-app/shared/components/primer/tooltip.directive';
import { OpBasicRangeDatePickerComponent } from './basic-range-date-picker.component';

describe('OpBasicRangeDatePickerComponent', () => {
  let fixture:ComponentFixture<OpBasicRangeDatePickerComponent>;

  beforeEach(async () => {
    vi.spyOn(OpBasicRangeDatePickerComponent.prototype as unknown as { initializeDatePicker:() => void }, 'initializeDatePicker')
      .mockImplementation(() => undefined);

    await TestBed
      .configureTestingModule({
        imports: [FormsModule, OpTooltipDirective],
        declarations: [OpBasicRangeDatePickerComponent],
        schemas: [NO_ERRORS_SCHEMA],
        providers: [
          { provide: I18nService, useValue: { t: (key:string) => (key === 'js.button_clear' ? 'Clear' : key) } },
          { provide: TimezoneService, useValue: {} },
          { provide: DeviceService, useValue: { isMobile: false } },
        ],
      })
      .compileComponents();

    fixture = TestBed.createComponent(OpBasicRangeDatePickerComponent);
    fixture.componentRef.setInput('showClearButton', true);
    fixture.componentRef.setInput('value', ['2026-10-01', '2026-10-07']);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('labels the icon-only clear button with a tooltip', () => {
    expect(screen.getByRole('button', { name: 'Clear' })).toBeInTheDocument();
    expect(fixture.nativeElement.querySelectorAll('tool-tip')).toHaveLength(1);
  });

  it('removes the clear button and its tooltip once the value is cleared', async () => {
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }));

    await waitFor(() => expect(screen.queryByRole('button', { name: 'Clear' })).not.toBeInTheDocument());
    expect(fixture.nativeElement.querySelectorAll('tool-tip')).toHaveLength(0);
  });
});
