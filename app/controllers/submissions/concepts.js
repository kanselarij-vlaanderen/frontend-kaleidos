import Controller from '@ember/controller';
import { action } from '@ember/object';
import { tracked } from '@glimmer/tracking';
import { service } from '@ember/service';
import formatDate from 'frontend-kaleidos/utils/format-date-search-param';
import { PAGINATION_SIZES } from 'frontend-kaleidos/config/config';

export default class CasesSubmissionsConceptsController extends Controller {
  @service currentSession;
  @service router;

  queryParams = [
    {
      page: {
        type: 'number',
      },
    },
    {
      size: {
        type: 'number',
      },
    },
    {
      sortSubmissions: {
        type: 'string',
      },
    },
    {
      dateFrom: {
        type: 'string',
      },
    },
    {
      dateTo: {
        type: 'string',
      },
    },
    {
      submissionFilter: {
        type: 'string',
      },
    },
    {
      showAllOrganizations: {
        type: 'boolean',
      },
    }
  ];

  @tracked page = 0;
  @tracked size = PAGINATION_SIZES[2];
  @tracked sortSubmissions = '-created';
  @tracked dateFrom = null;
  @tracked dateTo = null;
  @tracked isLoadingModel;
  @tracked filtersOpen = false;
  @tracked submissionFilter = null;
  @tracked showAllOrganizations = false;

  constructor() {
    super(...arguments);
    this.submissionFilter = null;
  }

  @action
  onToggleFilters(open) {
    this.filtersOpen = open;
  }


  setSubmissionFilter = (value) => {
    this.submissionFilter = value;
    this.page = 0;
  };

  selectSize = (size) => {
    this.size = size;
    this.page = 0;
  };
  nextPage = () => (this.page += 1);
  prevPage = () => (this.page -= 1);

  setDateFrom = (date) => {
    this.dateFrom = formatDate(date);
    this.page = 0;
  };
  setDateTo = (date) => {
    this.dateTo = formatDate(date);
    this.page = 0;
  };

  toggleShowAllOrganizations = () => {
    this.showAllOrganizations = !this.showAllOrganizations;
    this.page = 0;
  };

  navigateToSubmission = (submission) => {
    this.router.transitionTo(
      'cases.submissions.submission',
      submission.id
    );
  }
}
