import Controller from '@ember/controller';
import { tracked } from '@glimmer/tracking';
import { PAGINATION_SIZES } from 'frontend-kaleidos/config/config';

export default class MonitoringQuarantineController extends Controller {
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
      sort: {
        type: 'string',
      },
    },
  ];

  @tracked page = 0;
  @tracked size = PAGINATION_SIZES[1];
  @tracked sort = '-analysis-ended'; // newest scan first

  nextPage = () => (this.page += 1);
  prevPage = () => (this.page -= 1);

  // The scanned file is a file or a draft file, each with its own relation.
  // Null if the file was deleted after it was scanned.
  getScannedFile = async (malwareAnalysis) => {
    const file = await malwareAnalysis.sampleRef;
    if (file) {
      return { file, isDraftFile: false };
    }
    const draftFile = await malwareAnalysis.draftSampleRef;
    return draftFile ? { file: draftFile, isDraftFile: true } : null;
  };
}
