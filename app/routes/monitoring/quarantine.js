import Route from '@ember/routing/route';
import { service } from '@ember/service';

export default class MonitoringQuarantineRoute extends Route {
  @service store;

  queryParams = {
    page: {
      refreshModel: true,
      as: 'pagina',
    },
    size: {
      refreshModel: true,
      as: 'aantal',
    },
    sort: {
      refreshModel: true,
      as: 'sorteer',
    },
  };

  /**
   * The scans in which the virus scanner found malware, newest first. The
   * file of such a scan is in quarantine.
   */
  model(params) {
    return this.store.query('malware-analysis', {
      'filter[:exact:result]': 'malicious',
      include: 'sample-ref,draft-sample-ref',
      sort: params.sort,
      page: {
        number: params.page,
        size: params.size,
      },
    });
  }
}
