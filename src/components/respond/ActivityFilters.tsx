import { ModusWcButton, ModusWcSelect, ModusWcTextInput } from '@trimble-oss/moduswebcomponents-react';
import { valueFrom } from '@/lib/modus-events';
import {
  ANY,
  SUBMIT_TO_CREWS,
  SUBMIT_TO_NAMES,
  WORK_ACTIVITIES,
  type ActivityFilter,
} from '@/data/lrs-work-history';

interface SelectOption {
  value: string;
  label: string;
}

interface ActivityFiltersProps {
  filter: ActivityFilter;
  scopeId: string;
  scopeOptions: SelectOption[];
  scopeDisabled: boolean;
  onChange: (patch: Partial<ActivityFilter>) => void;
}

function optionsWithAny(values: string[], anyLabel: string): SelectOption[] {
  return [{ value: ANY, label: anyLabel }, ...values.map((value) => ({ value, label: value }))];
}

export default function ActivityFilters({
  filter,
  scopeId,
  scopeOptions,
  scopeDisabled,
  onChange,
}: ActivityFiltersProps) {
  const fieldFiltersOn =
    filter.workActivity !== ANY || filter.submitToName !== ANY || filter.submitToCrew !== ANY;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-end gap-3">
        <div className="w-40">
          <ModusWcSelect
            label="Activity type"
            value="wo"
            options={[
              { value: 'wo', label: 'Work Order' },
              { value: 'sr', label: 'Service Request', disabled: true },
              { value: 'insp', label: 'Inspection', disabled: true },
            ]}
          />
        </div>
        <div className="min-w-56 flex-1">
          <ModusWcSelect
            label="Locations"
            value={scopeId}
            disabled={scopeDisabled}
            options={scopeOptions}
            onInputChange={(event) => onChange({ scope: valueFrom(event) })}
          />
        </div>
        <ModusWcTextInput
          label="From"
          type="date"
          value={filter.from}
          onInputChange={(event) => onChange({ from: valueFrom(event) })}
        />
        <ModusWcTextInput
          label="To"
          type="date"
          value={filter.to}
          onInputChange={(event) => onChange({ to: valueFrom(event) })}
        />
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-48 flex-1">
          <ModusWcSelect
            label="Work Activity"
            value={filter.workActivity}
            options={optionsWithAny(WORK_ACTIVITIES, 'All work activities')}
            onInputChange={(event) => onChange({ workActivity: valueFrom(event) })}
          />
        </div>
        <div className="min-w-48 flex-1">
          <ModusWcSelect
            label="Submit To Name"
            value={filter.submitToName}
            options={optionsWithAny(SUBMIT_TO_NAMES, 'All names')}
            onInputChange={(event) => onChange({ submitToName: valueFrom(event) })}
          />
        </div>
        <div className="min-w-48 flex-1">
          <ModusWcSelect
            label="Submit To Crew"
            value={filter.submitToCrew}
            options={optionsWithAny(SUBMIT_TO_CREWS, 'All crews')}
            onInputChange={(event) => onChange({ submitToCrew: valueFrom(event) })}
          />
        </div>
        <div className="no-print">
          <ModusWcButton
            color="tertiary"
            variant="borderless"
            size="md"
            shape="rectangle"
            type="button"
            disabled={!fieldFiltersOn}
            onButtonClick={() =>
              onChange({ workActivity: ANY, submitToName: ANY, submitToCrew: ANY })
            }
          >
            Clear filters
          </ModusWcButton>
        </div>
      </div>
    </div>
  );
}
