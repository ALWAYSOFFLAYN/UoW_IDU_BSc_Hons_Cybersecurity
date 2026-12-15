FROM ubuntu:latest

RUN apt-get update && \
    apt-get install -y openssh-server net-tools python3

RUN mkdir /var/run/sshd
RUN sed -i 's/#PermitEmptyPasswords no/PermitEmptyPasswords yes/g' /etc/ssh/sshd_config
RUN sed -i 's/#PermitRootLogin prohibit-password/PermitRootLogin yes/g' /etc/ssh/sshd_config
RUN passwd -d root

EXPOSE 22 
#SSH - enter vector
EXPOSE 80 
#HTTP 
EXPOSE 3306 
#mysql
EXPOSE 5432 
#postgre

RUN touch /home/flag.txt && \
    echo "ctf{nm4p_pr4ct1c3}" > /home/flag.txt && \
    chmod 644 /home/flag.txt

CMD ["/usr/sbin/sshd", "-D"]
