/*
<ProposalCardContainer>
                <h2>Invited</h2>

                {student.slice(0, 5).map((student) => (
                  <div key={student.UserEmail}>
                    <div>
                      <img
                        src={student.UserImageURL}
                        alt={`${student.UserFirstname} ${student.UserLastname}`}
                        className="result-image"
                      />
                      <p>
                        {student.UserFirstname} {student.UserLastname}
                      </p>
                      <p>Email: {student.UserEmail}</p>
                      <Action.Cancel className="invitecancelbtn" showText buttonText="Cancel" />
                    </div>
                  </div>
                ))}
              </ProposalCardContainer>
            </div>
            <div>
              <ProposalCardContainer>
                <h2>Accepted</h2>
                {student.slice(6, 9).map((student) => (
                  <div key={student.UserEmail}>
                    <div>
                      <img
                        src={student.UserImageURL}
                        alt={`${student.UserFirstname} ${student.UserLastname}`}
                        className="result-image"
                      />
                      <p>
                        {student.UserFirstname} {student.UserLastname}
                      </p>
                      <p>Email: {student.UserEmail}</p>
                    </div>
                  </div>
                ))}
              </ProposalCardContainer>
            </div>
            <div>
              <ProposalCardContainer>
                <h2>Your Invitations</h2>
                {student.slice(13, 17).map((student) => (
                  <div key={student.UserEmail}>
                    <div>
                      <img
                        src={student.UserImageURL}
                        alt={`${student.UserFirstname} ${student.UserLastname}`}
                        className="result-image"
                      />
                      <p>
                        {student.UserFirstname} {student.UserLastname}
                      </p>
                      <p>Email: {student.UserEmail}</p>
                      <Action.Submit className="inviteaddbtn" showText buttonText="Accept" />
                      <Action.Cancel className="invitecancelbtn" showText buttonText="Decline" />
                    </div>
                  </div>
                ))}
              </ProposalCardContainer>
*/