@path: 'probe'
service ProbeService {
  @cds.persistence.skip
  entity Items {
    key ID : Integer;
  }
}
